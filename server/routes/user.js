import express from 'express';
import { signup, signin } from '../controllers/user.js'; // 1. Add signin here

const router = express.Router();

router.post('/signin', signin); // 2. Add this line
router.post('/signup', signup);

export default router;