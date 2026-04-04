const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');

const getAllWishes = async (req, res) => {
    try {
        const query = `
            SELECT id, title, content, tag, header_image_url, created_at,
            (SELECT COUNT(*) FROM likes WHERE content_id = wishes.id AND content_type = 'wish') as like_count,
            CASE WHEN EXISTS (SELECT 1 FROM likes WHERE content_id = wishes.id AND content_type = 'wish' AND guest_id = ?) THEN 1 ELSE 0 END as is_liked
            FROM wishes
            ORDER BY created_at DESC
        `;

        const [rows] = await db.execute(query, [req.user.guest_id]);

        return res.status(200).json({
            success: true,
            data: rows
        });
    } catch (error) {
        console.error('Error in getAllWishes:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

const createWish = async (req, res) => {
    try {
        const { title, content, tag, header_image_url } = req.body;
        const created_by = req.user.id; // Admin ID

        if (!title) {
            return res.status(400).json({
                success: false,
                error: 'Title is required'
            });
        }

        const id = uuidv4();
        await db.execute(
            'INSERT INTO wishes (id, title, content, tag, header_image_url, created_by) VALUES (?, ?, ?, ?, ?, ?)',
            [id, title, content, tag, header_image_url, created_by]
        );

        return res.status(201).json({
            success: true,
            message: 'Wish created successfully',
            id: id
        });
    } catch (error) {
        console.error('Error in createWish:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

module.exports = {
    getAllWishes,
    createWish
};
