const express = require('express');
const router = express.Router();
const Inquiry = require('../models/Inquiry');

// POST new inquiry
router.post('/', async (req, res) => {
    const inquiry = new Inquiry({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        message: req.body.message,
        propertyId: req.body.propertyId
    });

    try {
        const newInquiry = await inquiry.save();
        res.status(201).json(newInquiry);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET all inquiries (Admin)
router.get('/', async (req, res) => {
    try {
        const inquiries = await Inquiry.find().populate('propertyId', 'title');
        res.json(inquiries);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
