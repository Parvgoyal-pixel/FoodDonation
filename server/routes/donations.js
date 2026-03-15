import express from 'express';
import Donation from '../models/Donation.js';

const router = express.Router();

// Create Donation
router.post('/', async (req, res) => {
    const newDonation = new Donation(req.body);
    try {
        const savedDonation = await newDonation.save();
        res.status(200).json(savedDonation);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Get All Donations (or filter by user)
router.get('/', async (req, res) => {
    const { userId, role } = req.query;
    try {
        let donations;
        if (role === 'donor') {
            donations = await Donation.find({ donorId: userId });
        } else if (role === 'receiver') {
            donations = await Donation.find({ receiverId: userId });
        } else {
            donations = await Donation.find();
        }
        res.status(200).json(donations);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Update Donation Status
router.put('/:id', async (req, res) => {
    try {
        const updatedDonation = await Donation.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );
        res.status(200).json(updatedDonation);
    } catch (err) {
        res.status(500).json(err);
    }
});

export default router;
