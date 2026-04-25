import RecommendationRequest from '../models/RecommendationRequest.js';

export const getRecommendationRequests = async (_req, res, next) => {
    try {
        const requests = await RecommendationRequest.find().sort({ createdAt: -1 });
        res.json({ ok: true, count: requests.length, data: requests });
    } catch (error) {
        next(error);
    }
};

export const getRecommendationRequestById = async (req, res, next) => {
    try {
        const request = await RecommendationRequest.findById(req.params.id);

        if (!request) {
            res.status(404);
            throw new Error('Solicitud de recomendacion no encontrada.');
        }

        res.json({ ok: true, data: request });
    } catch (error) {
        next(error);
    }
};

export const createRecommendationRequest = async (req, res, next) => {
    try {
        const request = await RecommendationRequest.create(req.body);
        res.status(201).json({ ok: true, data: request });
    } catch (error) {
        next(error);
    }
};

export const updateRecommendationRequest = async (req, res, next) => {
    try {
        const request = await RecommendationRequest.findByIdAndUpdate(req.params.id, req.body, {
            returnDocument: 'after',
            runValidators: true,
        });

        if (!request) {
            res.status(404);
            throw new Error('Solicitud de recomendacion no encontrada.');
        }

        res.json({ ok: true, data: request });
    } catch (error) {
        next(error);
    }
};

export const deleteRecommendationRequest = async (req, res, next) => {
    try {
        const request = await RecommendationRequest.findByIdAndDelete(req.params.id);

        if (!request) {
            res.status(404);
            throw new Error('Solicitud de recomendacion no encontrada.');
        }

        res.json({ ok: true, message: 'Solicitud de recomendacion eliminada correctamente.' });
    } catch (error) {
        next(error);
    }
};
