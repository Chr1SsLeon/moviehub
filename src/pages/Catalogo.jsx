import { useEffect, useMemo, useState } from 'react';
import MovieCard from '../components/ui/MovieCard';
import { catalogData } from '../data/catalogData';
import { contentApi } from '../services/api';

const Catalogo = () => {
    const [activeFilter, setActiveFilter] = useState('Todos');
    const [contents, setContents] = useState(catalogData);

    useEffect(() => {
        contentApi
            .getAll()
            .then((response) => setContents(response.data))
            .catch(() => setContents(catalogData));
    }, []);

    const filteredContents = useMemo(() => {
        if (activeFilter === 'Todos') return contents;
        if (activeFilter === 'Películas') return contents.filter((item) => item.type === 'Película');
        if (activeFilter === 'Series') return contents.filter((item) => item.type === 'Serie');
        return contents.filter((item) => item.genre === activeFilter);
    }, [activeFilter, contents]);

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
                        onClick={() => setActiveFilter(filter)}
                        className={`px-6 py-2 rounded-full border transition whitespace-nowrap ${activeFilter === filter
                                ? 'border-blue-500 bg-blue-600 text-white'
                                : 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                            }`}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredContents.map((item) => (
                    <MovieCard key={item._id || item.id} {...item} />
                ))}
            </div>
        </div>
    );
};

export default Catalogo;
