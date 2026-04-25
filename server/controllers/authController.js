import { signToken } from '../utils/token.js';

export const login = (req, res) => {
    const { email, password } = req.body;
    const demoEmail = process.env.DEMO_EMAIL || 'admin@moviehub.test';
    const demoPassword = process.env.DEMO_PASSWORD || 'moviehub123';

    if (email !== demoEmail || password !== demoPassword) {
        return res.status(401).json({
        ok: false,
        message: 'Correo o contraseña incorrectos.',
        });
    }

    const user = {
        name: 'Administrador',
        email: demoEmail,
        role: 'admin',
    };

    return res.json({
        ok: true,
        token: signToken(user),
        user,
    });
};
