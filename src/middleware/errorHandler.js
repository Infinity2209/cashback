const errorHandler = (err, req, res, next) => {
    console.log(err.stack);
    if (err.name == 'ValidationError') {
        return res.status(400).json({
            success: false,
            message: "Validation Error",
            details: Object.values(err.errors).map((val) => val.message),
        });
    }

    if (err.name == 'CastError') {
        return res.status(400).json({
            success: false,
            message: "Invalid ID",
        });
    }

    if (err.code && err.code == 11000) {
        return res.status(400).json({
            success: false,
            message: "Duplicate Field Value Entered",
        });
    }
    return res.status(500).json({
        success: false,
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong',
    });

};
module.exports = errorHandler;
