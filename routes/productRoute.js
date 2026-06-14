const express = require('express');
const router = express.Router();
const Product = require('../Product');
const upload = require('../uploadMiddleware');

const { authenticateToken, authorizeRole } = require('../authentication');

// Add Product (Vendor)
router.post('/', authenticateToken, authorizeRole('vendor'), upload.single('image'), async (req, res) => {
    try {
        const product = new Product({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category: req.body.category,
            vendorId: req.user.id,
            imageUrl: req.file ? req.file.path : null
        });
        await product.save();
        res.status(201).json(product);
    } catch (error) { res.status(500).json({ message: error.message }); }
});

// Get All
router.get('/', async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) { res.status(500).json({ message: error.message }); }
});

// Update Product Info
router.put('/:id', authenticateToken, authorizeRole('vendor', 'admin'), upload.single('image'), async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        if (req.user.role !== 'admin' && product.vendorId.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to update this product' });
        }

        product.name = req.body.name || product.name;
        product.description = req.body.description || product.description;
        product.price = req.body.price || product.price;
        product.status = req.body.status || product.status;

        if (req.file) {
            
            product.imageUrl = req.file.path;
        }

        const updatedProduct = await product.save();
        res.json(updatedProduct);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE PRODUCT (Vendor or Admin)
router.delete('/:id', authenticateToken, authorizeRole('vendor', 'admin'), async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        if (req.user.role !== 'admin' && product.vendorId.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to delete this product' });
        }

        await product.deleteOne(); 
        res.json({ message: 'Product removed' });
        
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
module.exports = router;