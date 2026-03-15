import express from 'express';
import Contact from '../models/Contact.js';

const router = express.Router();

// POST /api/contact - Save a new contact message
router.post('/', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const newContact = new Contact({
            name,
            email,
            message
        });

        const savedContact = await newContact.save();
        res.status(201).json({ success: true, data: savedContact, message: 'Message sent successfully' });
    } catch (err) {
        console.error("Contact Error:", err);
        res.status(500).json({ message: 'Server Error', error: err.message });
    }
});

// GET /api/contact - Get all messages (Admin usage potential)
router.get('/', async (req, res) => {
    try {
        // In a real app, adding admin auth middleware here is recommended
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json(contacts);
    } catch (err) {
        res.status(500).json(err);
    }
});

export default router;
