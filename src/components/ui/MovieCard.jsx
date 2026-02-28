import { Star } from 'lucide-react';

const MovieCard = ({ title, type, synopsis, rating, imageUrl, year, genre }) => {
    return (
        <div className="bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 group border border-slate-700/50 flex flex-col h-full">
            <div className="relative aspect-[2/3] overflow-hidden">
                <img
                    src={imageUrl}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    loading="lazy"
                />
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-white text-sm font-semibold">{rating}</span>
                </div>
                <div className="absolute top-3 left-3 bg-blue-600 px-2 py-1 rounded-md">
                    <span className="text-white text-xs font-bold uppercase tracking-wider">{type}</span>
                </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white leading-tight">{title}</h3>
                </div>
                <div className="flex items-center gap-2 mb-3 text-sm text-slate-400">
                    <span>{year}</span>
                    <span>&bull;</span>
                    <span>{genre}</span>
                </div>
                <p className="text-slate-300 text-sm line-clamp-3 mb-4 flex-grow">
                    {synopsis}
                </p>
            </div>
        </div>
    );
};

export default MovieCard;
