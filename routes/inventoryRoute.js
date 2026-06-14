const express = require('express');
const router = express.Router();
const Inventory = require('../Inventory');
const { authenticateToken, authorizeRole } = require('../authentication');

// Add Stock (Vendor/Admin)
router.post('/add', authenticateToken, authorizeRole('vendor', 'admin'), async (req, res) => {
    try {
        const { productId, warehouse, quantity } = req.body;
        let inventory = await Inventory.findOne({ product: productId, warehouse });

        if (inventory) {
            inventory.quantity += Number(quantity);
            await inventory.save();
        } else {
            inventory = await Inventory.create({ product: productId, warehouse, quantity });
        }
        res.json(inventory);
    } catch (error) { res.status(500).json({ message: error.message }); }
});

module.exports = router;