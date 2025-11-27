const Purchase = require('../models/Purchase');
const Cashback = require('../models/Cashback');
const User = require('../models/User');
const Store = require('../models/Store');

exports.createPurchase = async (req, res, next) => {
    try {
        const { userId, storeId, amount } = req.body;
        if (!userId || !storeId || !amount) {
            return res.status(400).json({ success: false, error: 'Missing required fields: User ID, Store ID, Amount' });
        }
        if (amount <= 0) {
            return res.status(400).json({ success: false, error: 'Amount must be greater than 0' });
        }
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }
        const store = await Store.findById(storeId);
        if (!store || !store.isActive) {
            return res.status(404).json({ success: false, error: 'Store not found or inactive' });
        }
        const purchase = await Purchase.create({ userId, storeId, amount, transactionId: `TXN-${Date.now()}${Math.random().toString(36).substring(2, 9)}` });
        const chashbackpercentage = store.cashbackRate || parseFloat(process.env.CASHBACK_PERCENTAGE) || 5;
        const cashbackAmount = (amount * chashbackpercentage) / 100;
        const cashback = await Cashback.create({ purchaseId: purchase._id, userId, amount: cashbackAmount, status: 'pending' });
        await purchase.populate('userId', 'name email');
        await purchase.populate('storeId', 'name category');
        res.status(201).json({
            success: true,
            data: {
                purchase: {
                    id: purchase._id,
                    transactionId: purchase.transactionId,
                    amount: purchase.amount,
                    status: purchase.status,
                    user: purchase.userId,
                    store: purchase.storeId,
                    createdAt: purchase.createdAt
                },
                cashback: {
                    id: cashback._id,
                    amount: cashback.amount,
                    status: cashback.status,
                    createdAt: cashback.createdAt
                }
            }
        });

    } catch (error) {
        next(error);
    }
};

exports.getPurchases = async (req, res, next) => {
    try {
        const purchases = await Purchase.findById(req.params.id).populate('userId', 'name email').populate('storeId', 'name category');
        if(!purchases){
            return res.status(404).json({ success: false, error: 'Purchase not found' });
        }
        const cashback = await Cashback.findOne({ purchaseId: purchases._id });
        res.status(200).json({ success: true, data: purchases,cashback });
    } catch (error) {
        next(error);
    }
};