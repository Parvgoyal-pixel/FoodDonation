import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String, // In production, this should be hashed!
        required: true,
    },
    role: {
        type: String,
        enum: ['donor', 'receiver', 'volunteer'],
        default: 'donor',
    },
    location: {
        lat: Number,
        lng: Number,
    },
    // Receiver specific fields
    receiverData: {
        need: String,
        needsList: [String],
        people: Number,
        type: { type: String, default: 'NGO' }
    }
}, { timestamps: true });

export default mongoose.model('User', UserSchema);
