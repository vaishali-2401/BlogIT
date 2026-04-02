import postRoutes from './routes/posts.js';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors'; 
import dotenv from 'dotenv';
import userRoutes from './routes/user.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// REPLACE app.use(cors()) with this entire block:
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "https://blogit-cqxb.onrender.com");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH , DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  
  // This is the CRITICAL part for the "Preflight" error
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', 'https://blogit-cqxb.onrender.com');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE');
    return res.status(200).json({});
}
  
  next();
});

app.use(express.json({ limit: "30mb", extended: true }));
app.use(express.urlencoded({ limit: "30mb", extended: true }));

// ROUTES
app.use('/user', userRoutes);
app.use('/posts', postRoutes);

app.get('/', (req, res) => {
    res.send('BlogIT Server is Running! 🚀');
});

// --- 2. USE PORT HERE ---
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Database Connected! ✅");
        // We use the variable PORT we defined above
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`)); 
    })
    .catch((error) => {
        console.log("DB Connection Error: ", error.message);
    });