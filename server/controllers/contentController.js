import Content from '../models/Content.js';

export const getContents = async (req, res, next) => {
    try {
        const { type, genre, top, search } = req.query;
        const filter = {};

        if (type) filter.type = type;
        if (genre) filter.genre = new RegExp(genre, 'i');
        if (top === 'true') filter.isTop10 = true;
        if (search) filter.title = new RegExp(search, 'i');

        const contents = await Content.find(filter).sort({ rank: 1, rating: -1, createdAt: -1 });
        res.json({ ok: true, count: contents.length, data: contents });
    } catch (error) {
        next(error);
    }
};

export const getContentById = async (req, res, next) => {
    try {
        const content = await Content.findById(req.params.id);

        if (!content) {
            res.status(404);
            throw new Error('Contenido no encontrado.');
        }

        res.json({ ok: true, data: content });
    } catch (error) {
        next(error);
    }
};

export const createContent = async (req, res, next) => {
    try {
        const content = await Content.create(req.body);
        res.status(201).json({ ok: true, data: content });
    } catch (error) {
        next(error);
    }
};

export const updateContent = async (req, res, next) => {
    try {
        const content = await Content.findByIdAndUpdate(req.params.id, req.body, {
            returnDocument: 'after',
            runValidators: true,
        });

        if (!content) {
            res.status(404);
            throw new Error('Contenido no encontrado.');
        }

        res.json({ ok: true, data: content });
    } catch (error) {
        next(error);
    }
};

export const deleteContent = async (req, res, next) => {
    try {
        const content = await Content.findByIdAndDelete(req.params.id);

        if (!content) {
            res.status(404);
            throw new Error('Contenido no encontrado.');
        }

        res.json({ ok: true, message: 'Contenido eliminado correctamente.' });
    } catch (error) {
        next(error);
    }
};
