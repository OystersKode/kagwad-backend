const db = require('../config/db');

// Helper to transform cloudinary URLs if needed
const getOptimizedImageUrl = (url) => {
    if (!url || !url.includes('cloudinary.com')) return url;
    // Insert transformations w_500,q_auto,f_auto
    // Example: https://res.cloudinary.com/demo/image/upload/v12345/sample.jpg
    // Become: https://res.cloudinary.com/demo/image/upload/w_500,q_auto,f_auto/v12345/sample.jpg
    return url.replace('/upload/', '/upload/w_500,q_auto,f_auto/');
};

const getAllNews = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        // Query news that are scheduled for now or earlier and not expired
        const query = `
            SELECT id, title, content, header_image_url, created_at, 
            (SELECT COUNT(*) FROM likes WHERE content_id = news.id AND content_type = 'news') as like_count
            FROM news
            WHERE (scheduled_at <= CURRENT_TIMESTAMP OR scheduled_at IS NULL)
            AND (expiry_date > CURRENT_TIMESTAMP OR expiry_date IS NULL)
            ORDER BY created_at DESC
            LIMIT ? OFFSET ?
        `;

        const [newsItems] = await db.execute(query, [String(limit), String(offset)]);

        // Count for pagination
        const [totalCountRows] = await db.execute(`
            SELECT COUNT(*) as total FROM news 
            WHERE (scheduled_at <= CURRENT_TIMESTAMP OR scheduled_at IS NULL)
            AND (expiry_date > CURRENT_TIMESTAMP OR expiry_date IS NULL)
        `);
        const total = totalCountRows[0].total;

        // Optimize news images
        const optimizedNews = newsItems.map(item => ({
            ...item,
            header_image_url: getOptimizedImageUrl(item.header_image_url),
        }));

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

        const [newsRows] = await db.execute(`
            SELECT id, title, content, header_image_url, created_at,
            (SELECT COUNT(*) FROM likes WHERE content_id = ? AND content_type = 'news') as like_count
            FROM news WHERE id = ?
        `, [id, id]);

        if (newsRows.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'News not found'
            });
        }

        const news = newsRows[0];
        news.header_image_url = getOptimizedImageUrl(news.header_image_url);

        // Fetch additional images if any
        const [imageRows] = await db.execute('SELECT image_url FROM news_images WHERE news_id = ?', [id]);
        news.images = imageRows.map(img => getOptimizedImageUrl(img.image_url));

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

module.exports = {
    getAllNews,
    getNewsDetail
};
