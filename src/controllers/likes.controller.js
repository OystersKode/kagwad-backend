const db = require('../config/db');

const toggleLike = async (req, res) => {
    try {
        const { content_id, content_type } = req.body;
        const guest_id = req.user.guest_id;

        if (!content_id || !content_type) {
            return res.status(400).json({
                success: false,
                error: 'content_id and content_type are required'
            });
        }

        // Check if like exists
        const [rows] = await db.execute(
            'SELECT id FROM likes WHERE guest_id = ? AND content_id = ? AND content_type = ?',
            [guest_id, content_id, content_type]
        );

        if (rows.length > 0) {
            // Unlike
            await db.execute(
                'DELETE FROM likes WHERE guest_id = ? AND content_id = ? AND content_type = ?',
                [guest_id, content_id, content_type]
            );
            return res.status(200).json({
                success: true,
                message: 'Unliked successfully'
            });
        } else {
            // Like
            await db.execute(
                'INSERT INTO likes (guest_id, content_id, content_type) VALUES (?, ?, ?)',
                [guest_id, content_id, content_type]
            );
            return res.status(200).json({
                success: true,
                message: 'Liked successfully'
            });
        }

    } catch (error) {
        console.error('Error in toggleLike:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

module.exports = {
    toggleLike
};
