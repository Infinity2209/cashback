const express = require('express');
const router = express.Router();
const purchaseController = require('../controllers/purchase.controller');

// Route to create a new purchase
router.post('/purchases', purchaseController.createPurchase);
router.get('/:id', purchaseController.getPurchases);

module.exports = router;