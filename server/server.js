import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import connectDatabase from './config/database.js';
import { requireDatabase } from './middlewares/databaseMiddleware.js';
import { errorHandler, notFound } from './middlewares/errorMiddleware.js';
import authRoutes from './routes/authRoutes.js';
import contentRoutes from './routes/contentRoutes.js';
import recommendationRoutes from './routes/recommendationRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5050;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'production') {
    app.use(morgan('dev'));
}

app.get('/api/health', (_req, res) => {
    res.json({
        ok: true,
        service: 'MovieHub API',
        database: mongoose.connection.readyState === 1 ? 'connected' : 'not-connected',
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/contents', requireDatabase, contentRoutes);
app.use('/api/reviews', requireDatabase, reviewRoutes);
app.use('/api/recommendations', requireDatabase, recommendationRoutes);

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
    try {
        await connectDatabase();
        app.listen(port, () => {
            console.log(`API MovieHub escuchando en puerto ${port}`);
        });
    } catch (error) {
        console.error('No se pudo iniciar la API:', error.message);
        process.exit(1);
    }
};

startServer();
