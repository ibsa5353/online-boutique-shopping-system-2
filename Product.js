const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    productId: { type: String, required: true, unique: true },
    description: { type: String },
    photo: { type: String },
    quantity: { type: Number, default: 0 },
    availableQuantity: { type: Number, default: 0 },
    price: { type: Number, required: true },
    category: { type: String },
    subCategory: { type: String },
    deliveryMode: { type: String },
    deliveryLeadTime: { type: Number },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);
