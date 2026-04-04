const { v4: uuidv4 } = require('uuid');
const db = require('../config/db');

// Helper to transform cloudinary URLs if needed
const getOptimizedImageUrl = (url) => {
    if (!url || !url.includes('cloudinary.com')) return url;
    // Insert transformations w_500,q_auto,f_auto
    // Example: https://res.cloudinary.com/demo/image/upload/v12345/sample.jpg
    // Become: https://res.cloudinary.com/demo/image/upload/w_500,q_auto,f_auto/v12345/sample.jpg
    return url.replace('/upload/', '/upload/w_500,q_auto,f_auto/');
};

const cloudinary = require('../config/cloudinary');

const uploadImage = async (req, res) => {
    try {
        const { image_base64 } = req.body;
        if (!image_base64) {
            return res.status(400).json({ success: false, error: 'No image data provided' });
        }

        const uploadResponse = await cloudinary.uploader.upload(image_base64, {
            folder: 'grampanchayat/news',
            resource_type: 'auto'
        });

        return res.status(200).json({
            success: true,
            image_url: uploadResponse.secure_url
        });
    } catch (error) {
        console.error('Cloudinary Upload Error:', error);
        return res.status(500).json({ success: false, error: 'Failed to upload image' });
    }
};

const getAllNews = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const guestId = req.user.guest_id || req.user.id || null;

        // Query news that are scheduled for now or earlier and not expired
        const query = `
            SELECT news.id, news.title, news.content, news.category, news.header_image_url, news.images, news.created_at,
            (SELECT COUNT(*) FROM likes WHERE content_id = news.id AND content_type = 'news') as like_count,
            CASE WHEN EXISTS (SELECT 1 FROM likes WHERE content_id = news.id AND content_type = 'news' AND guest_id = ?) THEN 1 ELSE 0 END as is_liked
            FROM news
            WHERE (scheduled_at <= CURRENT_TIMESTAMP OR scheduled_at IS NULL)
            AND (expiry_date > CURRENT_TIMESTAMP OR expiry_date IS NULL)
            ORDER BY created_at DESC
            LIMIT ? OFFSET ?
        `;

        const [newsItems] = await db.execute(query, [guestId, String(limit), String(offset)]);

        // Count for pagination
        const [totalCountRows] = await db.execute(`
            SELECT COUNT(*) as total FROM news 
            WHERE (scheduled_at <= CURRENT_TIMESTAMP OR scheduled_at IS NULL)
            AND (expiry_date > CURRENT_TIMESTAMP OR expiry_date IS NULL)
        `);
        const total = totalCountRows[0].total;

        // Optimize news images
        const optimizedNews = newsItems.map(item => {
            let images = [];
            try {
                images = typeof item.images === 'string' ? JSON.parse(item.images) : (item.images || []);
            } catch (e) {
                images = [];
            }

            return {
                ...item,
                header_image_url: getOptimizedImageUrl(item.header_image_url),
                images: images.map(img => getOptimizedImageUrl(img))
            };
        });

        return res.status(200).json({
            success: true,
            data: optimizedNews,
            pagination: {
                page,
                limit,
                total
            }
        });

    } catch (error) {
        console.error('Error in getAllNews:', error.stack);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

const getNewsDetail = async (req, res) => {
    try {
        const { id } = req.params;
        const guestId = req.user.guest_id || req.user.id || null;

        const [newsRows] = await db.execute(`
            SELECT id, title, content, category, header_image_url, images, created_at,
            (SELECT COUNT(*) FROM likes WHERE content_id = ? AND content_type = 'news') as like_count,
            CASE WHEN EXISTS (SELECT 1 FROM likes WHERE content_id = ? AND content_type = 'news' AND guest_id = ?) THEN 1 ELSE 0 END as is_liked
            FROM news WHERE id = ?
        `, [id, id, guestId, id]);

        if (newsRows.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'News not found'
            });
        }

        const news = newsRows[0];
        news.header_image_url = getOptimizedImageUrl(news.header_image_url);

        let additionalImages = [];
        try {
            additionalImages = typeof news.images === 'string' ? JSON.parse(news.images) : (news.images || []);
        } catch (e) {
            additionalImages = [];
        }

        news.images = additionalImages.map(img => getOptimizedImageUrl(img));

        return res.status(200).json({
            success: true,
            data: news
        });

    } catch (error) {
        console.error('Error in getNewsDetail:', error.stack);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

const createNews = async (req, res) => {
    try {
        const { title, content, category, header_image_url, scheduled_at, expiry_date, images } = req.body;
        const created_by = req.user.id;

        if (!title || !content) {
            return res.status(400).json({
                success: false,
                error: 'Title and content are required'
            });
        }

        const news_id = uuidv4();
        await db.execute(`
            INSERT INTO news (id, title, content, category, header_image_url, created_by, scheduled_at, expiry_date)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [news_id, title, content, category || 'Updates', header_image_url, created_by, scheduled_at || null, expiry_date || null]);

        // Gallery images
        if (images && images.length > 0) {
            for (const imageUrl of images) {
                await db.execute('INSERT INTO news_images (id, news_id, image_url) VALUES (?, ?, ?)', [uuidv4(), news_id, imageUrl]);
            }
        }

        return res.status(201).json({
            success: true,
            id: news_id,
            message: 'News created successfully'
        });

    } catch (error) {
        console.error('Error in createNews:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

const updateNews = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, header_image_url, scheduled_at, expiry_date } = req.body;

        await db.execute(`
            UPDATE news SET title = ?, content = ?, header_image_url = ?, scheduled_at = ?, expiry_date = ?
            WHERE id = ?
        `, [title, content, header_image_url, scheduled_at || null, expiry_date || null, id]);

        return res.status(200).json({
            success: true,
            message: 'News updated successfully'
        });

    } catch (error) {
        console.error('Error in updateNews:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

const deleteNews = async (req, res) => {
    try {
        const { id } = req.params;
        await db.execute('DELETE FROM news WHERE id = ?', [id]);
        return res.status(200).json({
            success: true,
            message: 'News deleted successfully'
        });
    } catch (error) {
        console.error('Error in deleteNews:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

module.exports = {
    getAllNews,
    getNewsDetail,
    createNews,
    updateNews,
    deleteNews,
    uploadImage
};
