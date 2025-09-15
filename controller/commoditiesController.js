const express = require('express');
const Commodity=require('../models/commodities')
const router = express.Router();



// ✅ Create a new commodity
router.post('/commodities', async (req, res) => {
    try {
        const { name, rate } = req.body;
        const commodity = new Commodity({ name, rate });
        await commodity.save();
        res.status(201).json({ message: 'Commodity added successfully', commodity });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// ✅ Get all commodities
router.get('/commodities', async (req, res) => {
    try {
        const commodities = await Commodity.find();
        res.status(200).json(commodities);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// ✅ Get a single commodity by ID
router.get('/commodities/:id', async (req, res) => {
    try {
        const commodity = await Commodity.findById(req.params.id);
        if (!commodity) return res.status(404).json({ message: 'Commodity not found' });
        res.status(200).json(commodity);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// ✅ Update a commodity
router.put('/commodities/:id', async (req, res) => {
    try {
        const { name, rate } = req.body;
        const commodity = await Commodity.findByIdAndUpdate(req.params.id, { name, rate }, { new: true });
        if (!commodity) return res.status(404).json({ message: 'Commodity not found' });
        res.status(200).json({ message: 'Commodity updated successfully', commodity });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// ✅ Delete a commodity
router.delete('/commodities/:id', async (req, res) => {
    try {
        const commodity = await Commodity.findByIdAndDelete(req.params.id);
        if (!commodity) return res.status(404).json({ message: 'Commodity not found' });
        res.status(200).json({ message: 'Commodity deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

module.exports = router;
