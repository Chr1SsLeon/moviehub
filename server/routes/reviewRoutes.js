import { Router } from 'express';
import {
    createReview,
    deleteReview,
    getReviewById,
    getReviews,
    updateReview,
} from '../controllers/reviewController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = Router();

router.route('/').get(getReviews).post(protect, createReview);
router.route('/:id').get(getReviewById).put(protect, updateReview).delete(protect, deleteReview);

export default router;
