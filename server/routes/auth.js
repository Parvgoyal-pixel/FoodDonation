import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role, location } = req.body;
        
        // Basic validation
        if (!name || !email || !password || !role) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: 'Invalid email address format' });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email is already registered. Please login.' });
        }

        const newUser = new User({
            name,
            email,
            password, // In real app, hash this!
            role,
            location,
            receiverData: role === 'receiver' ? {
                need: 'Recently Joined',
                needsList: [],
                people: 0,
                type: 'NGO'
            } : undefined
        });

        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Simple password check (In real app, use bcrypt.compare)
        if (user.password !== password) {
            return res.status(400).json({ message: 'Wrong credentials' });
        }

        // Role verification
        if (req.body.role && user.role !== req.body.role) {
            return res.status(403).json({ 
                message: `Access denied. This account is registered as a ${user.role}.` 
            });
        }

        const { password: _, ...others } = user._doc;
        res.status(200).json(others);
    } catch (err) {
        res.status(500).json(err);
    }
});

export default router;
