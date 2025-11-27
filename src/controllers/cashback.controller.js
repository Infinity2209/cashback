const Cashback = require('../models/Cashback');

exports.approveCashback = async (req, res, next) => {
    const { cashbackId } = req.params;
    const { action, reason, approvedBy } = req.body;

    if (!action || !['approved', 'rejected'].includes(action)) {
        return res.status(400).json({ success: false, message: 'Invalid action. Must be "approved" or "rejected".' });
    }

    if (action === 'rejected' && !reason) {
        return res.status(400).json({ success: false, message: 'Rejection reason is required when rejecting cashback.' });
    }

    const cashback = await Cashback.findById(cashbackId);

    if (!cashback) {
        return res.status(404).json({ success: false, message: 'Cashback not found' });
    }

    if (cashback.status !== 'pending') {
        return res.status(400).json({ success: false, message: 'Cashback is not pending' });
    }

    const { status } = req.body;

    try {
        const cashback = await Cashback.findById(cashbackId);

        if (!cashback) {
            return res.status(404).json({ success: false, message: 'Cashback not found' });
        }

        if (cashback.status !== 'pending') {
            return res.status(400).json({ success: false, message: `Cashback is not pending ${cashback.status}` });
        }

        cashback.status = action === 'approved' ? 'approved' : 'rejected';
        cashback.approvedBy = approvedBy || 'System';
        cashback.approvedAt = new Date();
        if (action === 'rejected') {
            cashback.rejectionReason = reason;
        }
        await cashback.save();

        await cashback.populate('purchaseId');
        await cashback.populate('userId', 'name email');

        res.json({
            success: true,
            data: {
                cashback: {
                    id: cashback._id,
                    amount: cashback.amount,
                    status: cashback.status,
                    approvedBy: cashback.approvedBy,
                    approvedAt: cashback.approvedAt,
                    rejectionReason: cashback.rejectionReason,
                    purchase: cashback.purchaseId,
                    user: cashback.userId
                }
            },
            message: `Cashback ${action} successfully`
        });

    } catch (error) {
        next(error);
    }
};

exports.getCashbackByUser = async (req, res, next) => {
    try {
        const cashbacks = await Cashback.find({ userId: req.params.userId }).populate('purchaseId').populate('userId', 'name email');
        if(!cashbacks.length){
            return res.status(404).json({ success: false, message: 'Cashback not found' });
        }
        res.json({
            success: true,
            data: cashbacks
        });
    } catch (error) {
        next(error);
    }
};
exports.listCashbacks = async (req, res, next) => {
    try {
        const {status, userId } = req.query;
        const filter = {};
        if (status) filter.status = status;
        if (userId) filter.userId = userId;
        const cashbacks = await Cashback.find(filter).populate('purchaseId').populate('userId', 'name email').sort('createdAt');
        res.json({
            success: true,
            data: {
                count: cashbacks.length,
                cashbacks
            }
        });
    } catch (error) {
        next(error);
    }
};
