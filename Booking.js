const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true }, // TS56001 format
    name: String,
    contact: String,
    email: String,
    address: String,
    hotel: String,
    room: String,
    noOfRooms: Number,
    extraPerson: Number,
    checkIn: String,
    checkOut: String,
    totalDays: Number,
    arrivalTime: String,
    status: { type: String, default: 'Pending' },
    bookedOn: { type: String, default: () => new Date().toLocaleString() },
    price: Number,
    total: Number,
    gstAmt: String,
    platAmt: String,
    extraAmt: String,
    comments: [{ text: String, status: String, time: String }] // Admin comments history
});

module.exports = mongoose.model('Booking', BookingSchema);