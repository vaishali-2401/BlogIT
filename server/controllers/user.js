import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.js';

export const signin = async (req, res) => {
    const { email, password } = req.body;
    console.log("--- Signin Attempt Started ---");
    console.log("1. Email received:", email);

    try {
        const existingUser = await User.findOne({ email });
        console.log("2. User search complete. Found:", existingUser ? "YES" : "NO");

        if (!existingUser) return res.status(404).json({ message: "User doesn't exist." });

        console.log("3. Comparing passwords...");
        const isPasswordCorrect = await bcrypt.compare(password, existingUser.password);
        console.log("4. Password correct:", isPasswordCorrect);

        if (!isPasswordCorrect) return res.status(400).json({ message: "Invalid credentials." });

        const secret = process.env.JWT_SECRET || 'test';
        console.log("5. Generating Token with secret:", secret === 'test' ? "USING FALLBACK" : "USING ENV");

        const token = jwt.sign(
            { email: existingUser.email, id: existingUser._id }, 
            secret, 
            { expiresIn: "1h" }
        );

        console.log("6. Token generated! Sending response...");
        return res.status(200).json({ result: existingUser, token });

    } catch (error) {
        console.log("❌ ERROR AT STEP:", error.message);
        return res.status(500).json({ message: "Something went wrong." });
    }
};

export const signup = async (req, res) => {
    const { email, password, firstName, lastName } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "User already exists." });

        const hashedPassword = await bcrypt.hash(password, 12);

        const result = await User.create({ 
            email, 
            password: hashedPassword, 
            name: `${firstName} ${lastName}` 
        });

        const secret = process.env.JWT_SECRET || 'test';

        const token = jwt.sign(
            { email: result.email, id: result._id }, 
            secret, 
            { expiresIn: "1h" }
        );

        res.status(201).json({ result, token });
    } catch (error) {
        console.error("Detailed Signup Error:", error);
        res.status(500).json({ message: "Something went wrong." });
    }
};