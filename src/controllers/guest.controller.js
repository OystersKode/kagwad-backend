const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const db = require('../config/db');

const createGuestSession = async (req, res) => {
    try {
        const { device_id } = req.body;

        if (!device_id) {
            return res.status(400).json({
                success: false,
                error: 'device_id is required'
            });
        }

        // Check if guest user already exists
        let guest_id;
        const [rows] = await db.execute('SELECT id FROM guest_users WHERE device_id = ?', [device_id]);

        if (rows.length > 0) {
            guest_id = rows[0].id;
        } else {
            // Create a new guest user
            guest_id = uuidv4();
            await db.execute(
                'INSERT INTO guest_users (id, device_id) VALUES (?, ?)',
                [guest_id, device_id]
            );
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                type: 'guest',
                guest_id: guest_id,
            },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Update guest_token in DB (optional but suggested)
        await db.execute('UPDATE guest_users SET guest_token = ? WHERE id = ?', [token, guest_id]);

        return res.status(200).json({
            success: true,
            token: token,
            guest_id: guest_id,
            expires_in: '7d'
        });

    } catch (error) {
        console.error('Error in createGuestSession:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

module.exports = {
    createGuestSession
};
