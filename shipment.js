const mongoose = require('mongoose');

const shipmentSchema = new mongoose.Schema({
    order: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Order', 
        required: true 
    },
    trackingNumber: { 
        type: String, 
        required: true 
    },
    status: { 
        type: String,
        enum: ['Label Created', 'Shipped', 'Out for Delivery', 'Delivered'],
        default: 'Shipped' 
    }
});

const Shipment = mongoose.model('Shipment', shipmentSchema, 'shipment');
module.exports = Shipment;