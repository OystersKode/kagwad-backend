const { v4: uuidv4 } = require('uuid');
const db = require('../config/db');

const submitRequest = async (req, res) => {
    try {
        const { name, mobile_number, address } = req.body;

        if (!name || !mobile_number) {
            return res.status(400).json({
                success: false,
                error: 'Name and mobile number are required'
            });
        }

        const id = uuidv4();
        await db.execute(
            'INSERT INTO member_requests (id, name, mobile_number, address) VALUES (?, ?, ?, ?)',
            [id, name, mobile_number, address]
        );

        return res.status(201).json({
            success: true,
            id: id,
            message: 'Request submitted successfully'
        });

    } catch (error) {
        console.error('Error in submitRequest:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

const getAllRequests = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM member_requests ORDER BY created_at DESC');
        return res.status(200).json({
            success: true,
            data: rows
        });
    } catch (error) {
        console.error('Error in getAllRequests:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

const updateRequestStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // approved, rejected

        if (!status) {
            return res.status(400).json({
                success: false,
                error: 'Status is required'
            });
        }

        await db.execute('UPDATE member_requests SET status = ? WHERE id = ?', [status, id]);

        return res.status(200).json({
            success: true,
            message: `Request ${status} successfully`
        });

    } catch (error) {
        console.error('Error in updateRequestStatus:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

module.exports = {
    submitRequest,
    getAllRequests,
    updateRequestStatus
};
