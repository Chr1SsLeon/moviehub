import crypto from 'crypto';

const getSecret = () => process.env.AUTH_SECRET || 'moviehub-demo-secret';

const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');

export const signToken = (payload) => {
    const body = encode({ ...payload, createdAt: Date.now() });
    const signature = crypto.createHmac('sha256', getSecret()).update(body).digest('base64url');
    return `${body}.${signature}`;
};

export const verifyToken = (token) => {
    if (!token || !token.includes('.')) return null;

    const [body, signature] = token.split('.');
    const expectedSignature = crypto.createHmac('sha256', getSecret()).update(body).digest('base64url');

    const signatureBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expectedSignature);

    if (signatureBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(signatureBuffer, expectedBuffer)) {
        return null;
    }

    return JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
};
