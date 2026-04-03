const db = require('../config/db');

const logActivity = async (req, res) => {
    try {
        const { action } = req.body;
        const guest_id = req.user.guest_id;

        if (!action) {
            return res.status(400).json({
                success: false,
                error: 'action is required'
            });
        }

        // Insert activity
        await db.execute(
            'INSERT INTO user_activity (guest_id, action) VALUES (?, ?)',
            [guest_id, action]
        );

        return res.status(200).json({
            success: true,
            message: 'Activity logged successfully'
        });

    } catch (error) {
        console.error('Error logging activity:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

module.exports = {
    logActivity
};
