const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    orderItems: [{
        product: { type: mongoose.Schema.Types.ObjectId, 
            ref: 'Product', 
            required: true 
        },
        qty: { 
            type: Number, 
            required: true 
        },
        price: { 
            type: Number, 
            required: true 
        }
    }],
    totalPrice: { 
        type: Number, 
        required: true 
    },
    status: { 
        type: String, 
        enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
        default: 'Pending' 
    }
}, 
{ 
    timestamps: true 
});

const Order = mongoose.model('Order', orderSchema, 'order');
module.exports = Order;