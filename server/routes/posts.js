import express from 'express';

// We import the "Managers" we created in Step 2
import { getPosts, createPost, deletePost, updatePost } from '../controllers/posts.js';

const router = express.Router();

// This defines the address for FETCHING blogs (GET request)
router.get('/', getPosts);

// This defines the address for SAVING a blog (POST request)
router.post('/', createPost);
router.delete('/:id', deletePost);
router.patch('/:id', updatePost);
export default router;