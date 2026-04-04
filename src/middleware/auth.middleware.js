const jwt = require('jsonwebtoken');

const authenticateGuest = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            error: 'Authorization token not found'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Contains type: 'guest' and guest_id
        next();
    } catch (err) {
        // Fallback check: Let admins access guest routes too
        try {
            const adminDecoded = jwt.verify(token, process.env.ADMIN_JWT_SECRET || process.env.JWT_SECRET);
            if (adminDecoded.type === 'admin') {
                req.user = adminDecoded;
                return next();
            }
        } catch (adminErr) {
            // Both failed
        }

        return res.status(401).json({
            success: false,
            error: 'Invalid or expired token'
        });
    }
};

module.exports = {
    authenticateGuest
};
