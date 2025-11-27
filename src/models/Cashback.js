const mongoose = require('mongoose');

const cashbackSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    purchaseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Purchase',
        required: true
    },
    amount: {
        type: Number,
        required: true,
        min:0
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'failed'],
        default: 'pending'
    },
    approvedBy:{type:String},
    approvedAt:{type:Date},
    rejectionReason:{type:String},
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Cashback', cashbackSchema);
