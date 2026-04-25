import dotenv from 'dotenv';
import connectDatabase from './config/database.js';
import Content from './models/Content.js';

dotenv.config();

const seedContents = [
    {
        title: 'Interstellar',
        type: 'Película',
        genre: 'Ciencia Ficción',
        year: '2014',
        rating: 8.6,
        synopsis: 'Un equipo de exploradores viaja a través de un agujero de gusano para buscar un futuro para la humanidad.',
        imageUrl: '/images/interstellar.jpg',
        isTop10: true,
        rank: 3,
    },
    {
        title: 'Breaking Bad',
        type: 'Serie',
        genre: 'Drama',
        year: '2008-2013',
        rating: 9.5,
        synopsis: 'Un profesor de química entra al mundo criminal para asegurar el futuro económico de su familia.',
        imageUrl: '/images/breaking_bad.jpg',
        isTop10: true,
        rank: 1,
    },
    {
        title: 'El Padrino',
        type: 'Película',
        genre: 'Crimen',
        year: '1972',
        rating: 9.2,
        synopsis: 'El patriarca de una familia criminal transfiere el control de su imperio a su hijo menor.',
        imageUrl: '/images/el_padrino.jpg',
        isTop10: true,
        rank: 2,
    },
    {
        title: 'Dune: Part Two',
        type: 'Película',
        genre: 'Ciencia Ficción',
        year: '2024',
        rating: 8.5,
        synopsis: 'Paul Atreides une fuerzas con los Fremen para enfrentar al imperio y cumplir su destino.',
        imageUrl: '/images/hero-bg.jpg',
        isTop10: false,
        rank: null,
    },
];

const runSeed = async () => {
    try {
        await connectDatabase();

        const operations = seedContents.map((content) => ({
            updateOne: {
                filter: { title: content.title },
                update: { $set: content },
                upsert: true,
            },
        }));

        const result = await Content.bulkWrite(operations);
        console.log(`Seed listo. Insertados: ${result.upsertedCount}, actualizados: ${result.modifiedCount}.`);
        process.exit(0);
    } catch (error) {
        console.error('No se pudo ejecutar el seed:', error.message);
        process.exit(1);
    }
};

runSeed();
