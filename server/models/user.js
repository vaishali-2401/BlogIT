import mongoose from 'mongoose';

const userSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true }, // unique ensures no double accounts
    password: { type: String, required: true },
    id: { type: String }
}, { timestamps: true }); // Automatically adds 'createdAt' and 'updatedAt'

export default mongoose.model("User", userSchema);