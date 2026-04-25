import { Router } from 'express';
import {
    createContent,
    deleteContent,
    getContentById,
    getContents,
    updateContent,
} from '../controllers/contentController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = Router();

router.route('/').get(getContents).post(protect, createContent);
router.route('/:id').get(getContentById).put(protect, updateContent).delete(protect, deleteContent);

export default router;
