const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const Booking = require('./Hotel.js/Booking'); // Step 2 wali file

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' })); // Photo upload support ke liye

// MongoDB se connect karein (Aapko .env file mein MONGO_URI dena hoga)
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("TirthStay Database Connected"))
    .catch(err => console.log("DB Connection Error:", err));

// Route: Naya Booking Save karne ke liye
app.post('/api/bookings', async (req, res) => {
    try {
        const newBooking = new Booking(req.body);
        await newBooking.save();
        res.status(201).json({ message: "Booking Success!", bookingId: newBooking.id });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Route: Admin ke liye saare Bookings fetch karne ke liye
app.get('/api/bookings', async (req, res) => {
    const bookings = await Booking.find().sort({ bookedOn: -1 });
    res.json(bookings);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const Hotel = require('./models/Hotel');

// Route: Saare Hotels fetch karne ke liye (User aur Admin dono ke liye)
app.get('/api/hotels', async (req, res) => {
    try {
        const hotels = await Hotel.find();
        res.json(hotels);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Route: Hotel Save ya Update karne ke liye
app.post('/api/hotels/save', async (req, res) => {
    try {
        const hotelData = req.body;
        // Agar ID maujood hai toh update karein, warna naya banayein
        const hotel = await Hotel.findOneAndUpdate(
            { id: hotelData.id }, 
            hotelData, 
            { upsert: true, new: true }
        );
        res.status(200).json({ message: "Hotel Saved!", data: hotel });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Route: Hotel Delete karne ke liye
app.delete('/api/hotels/:id', async (req, res) => {
    try {
        await Hotel.findOneAndDelete({ id: req.params.id });
        res.json({ message: "Hotel Deleted Successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const cloudinary = require('cloudinary').v2;

// Cloudinary Configuration
cloudinary.config({ 
  cloud_name: 'your_cloud_name', 
  api_key: 'your_api_key', 
  api_secret: 'your_api_secret' 
});

// Image Upload Route
app.post('/api/upload', async (req, res) => {
    try {
        const fileStr = req.body.data; // Base64 string from frontend
        const uploadResponse = await cloudinary.uploader.upload(fileStr, {
            upload_preset: 'tirthstay_hotels', // Cloudinary mein preset banayein
        });
        res.json({ url: uploadResponse.secure_url }); // Public URL wapas bhejein
    } catch (err) {
        res.status(500).json({ error: 'Image upload failed' });
    }
});