import { verifyToken } from '../utils/token.js';

export const protect = (req, res, next) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.replace('Bearer ', '') : null;
    const user = verifyToken(token);

    if (!user) {
        return res.status(401).json({
            ok: false,
            message: 'Inicia sesión para modificar datos.',
        });
    }

    req.user = user;
    return next();
};
