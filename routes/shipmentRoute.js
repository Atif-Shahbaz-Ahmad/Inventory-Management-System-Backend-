const express = require('express');
const router = express.Router();
const Shipment = require('../shipment');
const Order = require('../order');
const { authenticateToken, authorizeRole } = require('../authentication');

// 1. CREATE SHIPMENT
router.post('/', authenticateToken, authorizeRole('admin'), async (req, res) => {
    try {
        const { orderId, trackingNumber } = req.body;

        const order = await Order.findById(orderId);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        const shipment = await Shipment.create({
            order: orderId,
            trackingNumber
        });

        order.status = 'Shipped';
        await order.save();

        res.status(201).json(shipment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2. TRACK SHIPMENT 
router.get('/:orderId', async (req, res) => {
    try {
        const shipment = await Shipment.findOne({ order: req.params.orderId });
        
        if (!shipment) {
            return res.status(404).json({ message: 'Tracking info not found for this order' });
        }
        
        res.json(shipment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;