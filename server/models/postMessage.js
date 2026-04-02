import mongoose from 'mongoose';

const postSchema = mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    name: String,        // The author's name (e.g., "Vaishali")
    creator: String,     // The user's ID
    category: { type: String, required: true }, 
    imageLink: String,   
    likes: { type: [String], default: [] },
    createdAt: { type: Date, default: new Date() },
});

export default mongoose.model('PostMessage', postSchema);