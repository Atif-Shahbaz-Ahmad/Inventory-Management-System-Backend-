const mongoose = require('mongoose');

const returnSchema = new mongoose.Schema({
    order: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Order', 
        required: true 
    },
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    reason: { 
        type: String, 
        required: true 
    },
    proofImage: { 
        type: String 
    }, // Multer Image Path
    status: { 
        type: String, 
        enum: ['Requested', 'Approved', 'Rejected', 'Refunded'],
        default: 'Requested'
    }
});

const Return = mongoose.model('Return', returnSchema, 'return');
module.exports = Return