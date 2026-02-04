const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    items: [{
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        quantity: { type: Number, required: true },
        priceAtPurchase: { type: Number, required: true }
    }],
    totalPrice: { type: Number, required: true },
    shippingAddress: { type: String },
    phone: { type: String },
    email: { type: String },
    paymentStatus: { type: String, enum: ['Pending', 'Completed', 'Failed'], default: 'Pending' },
    deliveryStatus: { type: String, enum: ['Waiting', 'Delivered', 'Cancelled'], default: 'Waiting' },
    orderDate: { type: Date, default: Date.now },
    deliveryDate: { type: Date }
});

module.exports = mongoose.model('Order', orderSchema);
