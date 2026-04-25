import crypto from 'crypto';

const now = () => new Date().toISOString();

export const createMemoryId = (prefix) => `${prefix}-${crypto.randomUUID()}`;

export const memoryStore = {
    contents: [
        {
            _id: 'demo-content-1',
            title: 'Interstellar',
            type: 'Película',
            genre: 'Ciencia Ficción',
            year: '2014',
            rating: 8.6,
            synopsis: 'Un equipo de exploradores viaja a través de un agujero de gusano para buscar un futuro para la humanidad.',
            imageUrl: '/images/interstellar.jpg',
            isTop10: true,
            rank: 3,
            createdAt: now(),
            updatedAt: now(),
        },
        {
            _id: 'demo-content-2',
            title: 'Breaking Bad',
            type: 'Serie',
            genre: 'Drama',
            year: '2008-2013',
            rating: 9.5,
            synopsis: 'Un profesor de química entra al mundo criminal para asegurar el futuro económico de su familia.',
            imageUrl: '/images/breaking_bad.jpg',
            isTop10: true,
            rank: 1,
            createdAt: now(),
            updatedAt: now(),
        },
        {
            _id: 'demo-content-3',
            title: 'El Padrino',
            type: 'Película',
            genre: 'Crimen',
            year: '1972',
            rating: 9.2,
            synopsis: 'El patriarca de una familia criminal transfiere el control de su imperio a su hijo menor.',
            imageUrl: '/images/el_padrino.jpg',
            isTop10: true,
            rank: 2,
            createdAt: now(),
            updatedAt: now(),
        },
    ],
    reviews: [
        {
            _id: 'demo-review-1',
            content: 'demo-content-1',
            author: 'Profesor Demo',
            score: 9,
            comment: 'Lista para probar el endpoint de reseñas en Postman.',
            createdAt: now(),
            updatedAt: now(),
        },
    ],
    recommendations: [
        {
            _id: 'demo-recommendation-1',
            format: 'Película',
            genre: 'Ciencia Ficción',
            mood: 'Para pensar',
            suggestedTitle: 'Interstellar',
            notes: 'Solicitud de ejemplo para la presentación.',
            createdAt: now(),
            updatedAt: now(),
        },
    ],
};

export const isMemoryId = (id) => typeof id === 'string' && id.startsWith('demo-');
