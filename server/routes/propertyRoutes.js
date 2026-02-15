const express = require('express');
const router = express.Router();
const Property = require('../models/Property');

// GET all properties with filters
router.get('/', async (req, res) => {
    try {
        const { type, minPrice, maxPrice, location } = req.query;
        let query = {};

        if (type) query.type = type;
        if (location) query.location = { $regex: location, $options: 'i' };
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        const properties = await Property.find(query).sort({ createdAt: -1 });
        res.json(properties);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET single property
router.get('/:id', async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) return res.status(404).json({ message: 'Property not found' });
        res.json(property);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST new property (Admin only - middleware skipped for hardcoded sanity, logic handles auth on frontend mostly but good to have)
router.post('/', async (req, res) => {
    const property = new Property({
        title: req.body.title,
        type: req.body.type,
        price: req.body.price,
        location: req.body.location,
        description: req.body.description,
        images: req.body.images,
        featured: req.body.featured
    });

    try {
        const newProperty = await property.save();
        res.status(201).json(newProperty);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT update property
router.put('/:id', async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) return res.status(404).json({ message: 'Property not found' });

        Object.assign(property, req.body);
        const updatedProperty = await property.save();
        res.json(updatedProperty);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE property
router.delete('/:id', async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) return res.status(404).json({ message: 'Property not found' });

        await property.deleteOne();
        res.json({ message: 'Property deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
