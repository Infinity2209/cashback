const mongose = require('mongoose');

const purchaseSchema = new mongose.Schema({
    userId: {
        type: mongose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    storeId: {
        type: mongose.Schema.Types.ObjectId,
        ref: 'Store',
        required: true
    },
    amount: {
        type: Number,
        required: true,
        min:0
    },
    tranctionId: {
        type: String,
        unique: true
    },
    status:{
        type: String,
        enum: ['pending', 'completed', 'failed'],
        default: 'completed'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const User = mongose.model('Purchase', purchaseSchema);
