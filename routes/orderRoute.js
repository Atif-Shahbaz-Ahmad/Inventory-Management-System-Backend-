const express = require('express');
const router = express.Router();
const Order = require('../order');
const { authenticateToken, authorizeRole } = require('../authentication');

// Place Order (Customer)
router.post('/', authenticateToken, authorizeRole('customer'), async (req, res) => {
    try {
        const { orderItems, totalPrice } = req.body;
        const order = new Order({
            userId: req.user.id,
            orderItems,
            totalPrice
        });
        await order.save();
        res.status(201).json(order);
    } catch (error) { res.status(500).json({ message: error.message }); }
});

// My Orders
router.get('/myorders', authenticateToken, authorizeRole('customer'), async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id });
        res.json(orders);
    } catch (error) { res.status(500).json({ message: error.message }); }
});

module.exports = router;