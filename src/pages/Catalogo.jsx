import MovieCard from '../components/ui/MovieCard';

// Dummy data for the catalog
const catalogData = [
    {
        id: 1,
        title: 'Interstellar',
        type: 'Película',
        genre: 'Ciencia Ficción',
        year: '2014',
        rating: '8.6',
        synopsis: 'Un equipo de exploradores viaja a través de un agujero de gusano en el espacio en un intento por garantizar la supervivencia de la humanidad.',
        imageUrl: '/images/interstellar.jpg'
    },
    {
        id: 2,
        title: 'Breaking Bad',
        type: 'Serie',
        genre: 'Drama',
        year: '2008-2013',
        rating: '9.5',
        synopsis: 'Un profesor de química diagnosticado con cáncer inoperable se asocia con un antiguo alumno para asegurar el futuro financiero de su familia fabricando y vendiendo metanfetamina.',
        imageUrl: '/images/breaking_bad.jpg'
    },
    {
        id: 3,
        title: 'El Padrino',
        type: 'Película',
        genre: 'Crimen',
        year: '1972',
        rating: '9.2',
        synopsis: 'El anciano patriarca de una dinastía de crimen organizado transfiere el control de su imperio clandestino a su reacio hijo menor.',
        imageUrl: '/images/el_padrino.jpg'
    },
    {
        id: 4,
        title: 'Stranger Things',
        type: 'Serie',
        genre: 'Ciencia Ficción',
        year: '2016-Presente',
        rating: '8.7',
        synopsis: 'Cuando un niño desaparece, un pequeño pueblo descubre un misterio que involucra experimentos secretos, fuerzas sobrenaturales y a una extraña niña.',
        imageUrl: '/images/stranger_things.jpg'
    },
    {
        id: 5,
        title: 'El Caballero de la Noche',
        type: 'Película',
        genre: 'Acción',
        year: '2008',
        rating: '9.0',
        synopsis: 'Cuando la amenaza conocida como el Joker causa estragos y caos, Batman debe aceptar uno de los mayores desafíos psicológicos y físicos de su capacidad para combatir la injusticia.',
        imageUrl: '/images/batman.jpg'
    },
    {
        id: 6,
        title: 'Succession',
        type: 'Serie',
        genre: 'Drama',
        year: '2018-2023',
        rating: '8.8',
        synopsis: 'La familia Roy, dueña de uno de los conglomerados de medios y entretenimiento más grandes del mundo, lucha por el control de la compañía frente a la incertidumbre sobre la salud del patriarca de la familia.',
        imageUrl: '/images/succession.jpg'
    }
];

const Catalogo = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-12">
                <h1 className="text-4xl font-extrabold text-white mb-4">Catálogo Completo</h1>
                <p className="text-xl text-slate-400">
                    Explora toda nuestra cuidada selección de películas y series listas para maratonear.
                </p>
            </div>

            {/* Filter placeholder mapping */}
            <div className="flex gap-4 mb-8 overflow-x-auto pb-4">
                {['Todos', 'Películas', 'Series', 'Acción', 'Drama', 'Ciencia Ficción'].map((filter) => (
                    <button
                        key={filter}
                        className="px-6 py-2 rounded-full border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition whitespace-nowrap"
                    >
                        {filter}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {catalogData.map((item) => (
                    <MovieCard key={item.id} {...item} />
                ))}
            </div>
        </div>
    );
};

export default Catalogo;
