import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Get all users (for map markers)
router.get('/', async (req, res) => {
    try {
        const users = await User.find();
        
        // Transform for map consumption if needed, or send raw
        // The frontend expects specific structures, but we can send all and filter there
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json(err);
    }
});


// Get specific user
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        const { password, ...other } = user._doc;
        res.status(200).json(other);
    } catch (err) {
        res.status(500).json(err);
    }
});

export default router;
