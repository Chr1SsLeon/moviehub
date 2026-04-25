import Review from '../models/Review.js';

export const getReviews = async (req, res, next) => {
    try {
        const filter = req.query.content ? { content: req.query.content } : {};
        const reviews = await Review.find(filter)
            .populate('content', 'title type imageUrl')
            .sort({ createdAt: -1 });

        res.json({ ok: true, count: reviews.length, data: reviews });
    } catch (error) {
        next(error);
    }
};

export const getReviewById = async (req, res, next) => {
    try {
        const review = await Review.findById(req.params.id).populate('content', 'title type imageUrl');

        if (!review) {
            res.status(404);
            throw new Error('Resena no encontrada.');
        }

        res.json({ ok: true, data: review });
    } catch (error) {
        next(error);
    }
};

export const createReview = async (req, res, next) => {
    try {
        const review = await Review.create(req.body);
        const populatedReview = await review.populate('content', 'title type imageUrl');
        res.status(201).json({ ok: true, data: populatedReview });
    } catch (error) {
        next(error);
    }
};

export const updateReview = async (req, res, next) => {
    try {
        const review = await Review.findByIdAndUpdate(req.params.id, req.body, {
            returnDocument: 'after',
            runValidators: true,
        }).populate('content', 'title type imageUrl');

        if (!review) {
            res.status(404);
            throw new Error('Resena no encontrada.');
        }

        res.json({ ok: true, data: review });
    } catch (error) {
        next(error);
    }
};

export const deleteReview = async (req, res, next) => {
    try {
        const review = await Review.findByIdAndDelete(req.params.id);

        if (!review) {
            res.status(404);
            throw new Error('Resena no encontrada.');
        }

        res.json({ ok: true, message: 'Resena eliminada correctamente.' });
    } catch (error) {
        next(error);
    }
};
