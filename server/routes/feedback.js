import express from 'express';
import Feedback from '../models/Feedback.js';
import User from '../models/User.js';

const router = express.Router();

// Middleware to checking if user exists (Simple Auth)
const verifyUser = async (req, res, next) => {
    const userId = req.headers['user-id'];
    if (!userId) {
        return res.status(401).json({ message: 'Unauthorized: No User ID provided' });
    }
    try {
        const user = await User.findById(userId);
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized: User not found' });
        }
        req.user = user;
        next();
    } catch (err) {
        return res.status(500).json({ message: 'Server Error' });
    }
};

// Create Feedback
router.post('/', verifyUser, async (req, res) => {
    try {
        const newFeedback = new Feedback({
            user: req.user._id,
            rating: req.body.rating,
            category: req.body.category,
            message: req.body.message
        });
        const savedFeedback = await newFeedback.save();
        res.status(201).json(savedFeedback);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Get User's Feedback
router.get('/mine', verifyUser, async (req, res) => {
    try {
        const feedbacks = await Feedback.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.status(200).json(feedbacks);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Update Feedback
router.put('/:id', verifyUser, async (req, res) => {
    try {
        const feedback = await Feedback.findById(req.params.id);
        if (!feedback) {
            return res.status(404).json({ message: 'Feedback not found' });
        }
        
        // Ownership check
        if (feedback.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'You can only update your own feedback' });
        }

        const updatedFeedback = await Feedback.findByIdAndUpdate(
            req.params.id,
            {
                $set: req.body,
            },
            { new: true }
        );
        res.status(200).json(updatedFeedback);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Delete Feedback
router.delete('/:id', verifyUser, async (req, res) => {
    try {
        const feedback = await Feedback.findById(req.params.id);
        if (!feedback) {
            return res.status(404).json({ message: 'Feedback not found' });
        }

        // Ownership check
        if (feedback.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'You can only delete your own feedback' });
        }

        await feedback.deleteOne();
        res.status(200).json({ message: 'Feedback deleted' });
    } catch (err) {
        res.status(500).json(err);
    }
});

export default router;
