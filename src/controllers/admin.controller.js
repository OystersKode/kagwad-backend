const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const db = require('../config/db');

const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                error: 'Username and password are required'
            });
        }

        // Fetch admin
        const [rows] = await db.execute('SELECT id, username, password_hash, village_name FROM admins WHERE username = ?', [username]);

        if (rows.length === 0) {
            return res.status(401).json({
                success: false,
                error: 'Invalid username or password'
            });
        }

        const admin = rows[0];

        // Compare hash
        const isMatch = await bcrypt.compare(password, admin.password_hash);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                error: 'Invalid username or password'
            });
        }

        // Generate Token
        const token = jwt.sign(
            {
                type: 'admin',
                id: admin.id,
                username: admin.username
            },
            process.env.ADMIN_JWT_SECRET || process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        return res.status(200).json({
            success: true,
            token: token,
            admin: {
                id: admin.id,
                username: admin.username,
                village_name: admin.village_name
            }
        });

    } catch (error) {
        console.error('Error in adminLogin:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

const getDashboardStats = async (req, res) => {
    try {
        // Fetch stats: total users, total news, total likes
        const [userCount] = await db.execute('SELECT COUNT(*) as count FROM guest_users');
        const [newsCount] = await db.execute('SELECT COUNT(*) as count FROM news');
        const [likeCount] = await db.execute('SELECT COUNT(*) as count FROM likes');
        const [requestCount] = await db.execute('SELECT COUNT(*) as count FROM member_requests WHERE status = "pending"');

        // Fetch likes per category
        const [likesPerCategory] = await db.execute(`
            SELECT n.category, COUNT(l.id) as likes
            FROM news n
            JOIN likes l ON n.id = l.content_id
            WHERE l.content_type = 'news'
            GROUP BY n.category
        `);

        return res.status(200).json({
            success: true,
            data: {
                total_users: userCount[0].count,
                total_news: newsCount[0].count,
                total_likes: likeCount[0].count,
                pending_requests: requestCount[0].count,
                likes_per_category: likesPerCategory
            }
        });

    } catch (error) {
        console.error('Error in getDashboardStats:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

module.exports = {
    login,
    getDashboardStats
};
