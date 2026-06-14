const express = require('express');
const router = express.Router();
const Return = require('../Return');
const { authenticateToken, authorizeRole } = require('../authentication');
const upload = require('../uploadMiddleware');

// Request Return
router.post('/', authenticateToken, upload.single('proofImage'), async (req, res) => {
    try {
        const { orderId, reason } = req.body;
        const newReturn = new Return({
            user: req.user.id,
            order: orderId,
            reason,
            proofImage: req.file ? req.file.path : null
        });
        await newReturn.save();
        res.status(201).json(newReturn);
    } catch (error) { res.status(500).json({ message: error.message }); }
});

// 2. GET ALL RETURNS (Admin Only)
router.get('/', authenticateToken, authorizeRole('admin'), async (req, res) => {
    try {
        const returns = await Return.find({})
            .populate('user', 'name email')
            .populate('order', 'totalPrice status');
            
        res.json(returns);
    } catch (error) { 
        res.status(500).json({ message: error.message }); 
    }
});

module.exports = router;