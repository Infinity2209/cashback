const express = require('express');
const cors = require('cors');
const purchaseRoutes = require('./routes/purchase.routes');
const cashbackRoutes = require('./routes/cashback.routes');
const errorHandler = require('./middleware/errorHandler'); // Import the error handler middleware

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/purchases', purchaseRoutes);
app.use('/api/cashback', cashbackRoutes);

// Error handling middleware
app.use((req,res) => {
    res.status(404).json({success: false, error: 'Route not found'});
})

app.use(errorHandler); // Use the error handler middleware

module.exports = app;