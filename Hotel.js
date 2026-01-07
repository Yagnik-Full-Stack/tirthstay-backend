const mongoose = require('mongoose');

const HotelSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true },
    name: String,
    city: String,
    location: String,
    address: String,
    contact: String,
    email: String,
    manager: String,
    payment: String,
    facilities: [String],
    time: String,
    policy: String,
    gst: Number,
    platform: Number,
    busInfo: String,
    nearby: String,
    terms: String,
    image: String, // Base64 String
    rooms: [{
        type: { type: String },
        price: Number,
        cap: Number,
        extra: Number,
        image: String
    }]
});

module.exports = mongoose.model('Hotel', HotelSchema);