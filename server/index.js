import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoute from './routes/auth.js';
import donationRoute from './routes/donations.js';
import feedbackRoute from './routes/feedback.js';
import contactRoute from './routes/contact.js';
import userRoute from './routes/users.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoute);
app.use('/api/donations', donationRoute);
app.use('/api/users', userRoute);
app.use('/api/feedback', feedbackRoute);
app.use('/api/contact', contactRoute);

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB Atlas');
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Database connection error:', err);
    });

// Basic Route
app.get('/', (req, res) => {
    res.send('NourishMap API is running');
});
