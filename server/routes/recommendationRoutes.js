import { Router } from 'express';
import {
    createRecommendationRequest,
    deleteRecommendationRequest,
    getRecommendationRequestById,
    getRecommendationRequests,
    updateRecommendationRequest,
} from '../controllers/recommendationController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = Router();

router.route('/').get(getRecommendationRequests).post(createRecommendationRequest);
router
    .route('/:id')
    .get(getRecommendationRequestById)
    .put(protect, updateRecommendationRequest)
    .delete(protect, deleteRecommendationRequest);

export default router;
