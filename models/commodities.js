const mongoose = require('mongoose');

const CommoditySchema = new mongoose.Schema({
    name: { type: String, required: true },
    rate: { type: Number, required: true, min: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Commodity', CommoditySchema);
