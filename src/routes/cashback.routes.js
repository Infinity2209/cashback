const express = require('express');
const router = express.Router();
const cashbackController = require('../controllers/cashback.controller');

// Route to get all cashbacks
router.get('/', cashbackController.listCashbacks);

// Route to get a specific cashback by ID
router.get('/:id', cashbackController.getCashbackByUser);

router.put('/:cashbackId/approve', cashbackController.approveCashback);

module.exports = router;
