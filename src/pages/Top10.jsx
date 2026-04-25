import { Trophy, Star } from 'lucide-react';
import { getTop10Data } from '../data/catalogData';

const top10Data = getTop10Data();

const Top10 = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-16">
                <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Top 10 Histórico</h1>
                <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                    Las 10 obras maestras que considero absolutamente imprescindibles. Si no has visto alguna, empieza por aquí.
                </p>
            </div>

            <div className="space-y-6">
                {top10Data.map((item) => (
                    <div
                        key={item.rank}
                        className="flex flex-col md:flex-row bg-slate-800 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-blue-500/50 transition duration-300 group"
                    >
                        <div className="md:w-1/3 relative">
                            <img
                                src={item.imageUrl}
                                alt={item.title}
                                className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition duration-500"
                            />
                            <div className="absolute top-0 left-0 bg-yellow-500 text-slate-900 font-black text-2xl md:text-4xl w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-br-2xl">
                                {item.rank}
                            </div>
                        </div>
                        <div className="p-6 md:p-8 md:w-2/3 flex flex-col justify-center">
                            <div className="flex justify-between items-start mb-2">
                                <h2 className="text-2xl md:text-3xl font-bold text-white">{item.title}</h2>
                                <div className="flex items-center gap-1 bg-slate-900 px-3 py-1 rounded-full border border-slate-700">
                                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                    <span className="text-white font-bold">{item.rating}</span>
                                </div>
                            </div>
                            <div className="flex gap-2 text-sm text-blue-400 font-medium mb-4">
                                <span>{item.type}</span>
                                <span>&bull;</span>
                                <span>{item.year}</span>
                            </div>
                            <p className="text-slate-300 text-lg leading-relaxed">
                                "{item.desc}"
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Top10;
