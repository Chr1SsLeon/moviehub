import mongoose from 'mongoose';

export const requireDatabase = (_req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            ok: false,
            message: 'La base de datos no esta disponible. Revisa la configuracion del servidor.',
        });
    }

    return next();
};
