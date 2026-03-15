import mongoose from 'mongoose';

const DonationSchema = new mongoose.Schema({
    donorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    donorName: String,
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    receiverName: String,
    items: {
        type: String,
        required: true,
    },
    category: String,
    kg: Number,
    peopleHelped: Number,
    status: {
        type: String,
        enum: ['Pending', 'Accepted', 'In Transit', 'Delivered'],
        default: 'Pending',
    },
    date: {
        type: Date,
        default: Date.now,
    }
}, { timestamps: true });

export default mongoose.model('Donation', DonationSchema);
