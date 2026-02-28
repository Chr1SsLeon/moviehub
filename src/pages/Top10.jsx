import { Trophy, Star } from 'lucide-react';

const top10Data = [
    { rank: 1, title: 'Breaking Bad', type: 'Serie', year: '2008', rating: '9.5', imageUrl: '/images/breaking_bad.jpg', desc: 'La máxima obra maestra de la televisión moderna.' },
    { rank: 2, title: 'El Padrino', type: 'Película', year: '1972', rating: '9.2', imageUrl: '/images/el_padrino.jpg', desc: 'Un clásico intemporal que definió el género criminal.' },
    { rank: 3, title: 'Interstellar', type: 'Película', year: '2014', rating: '8.6', imageUrl: '/images/interstellar.jpg', desc: 'Una epopeya espacial visualmente deslumbrante.' },
    { rank: 4, title: 'Succession', type: 'Serie', year: '2018', rating: '8.8', imageUrl: '/images/succession.jpg', desc: 'Drama corporativo afilado y brillante.' },
    { rank: 5, title: 'El Caballero de la Noche', type: 'Película', year: '2008', rating: '9.0', imageUrl: '/images/batman.jpg', desc: 'La película de superhéroes que trascendió el género.' },
    { rank: 6, title: 'The Wire', type: 'Serie', year: '2002', rating: '9.3', imageUrl: '/images/the_wire.jpg', desc: 'La representación más cruda de Baltimore.' },
    { rank: 7, title: 'Pulp Fiction', type: 'Película', year: '1994', rating: '8.9', imageUrl: '/images/pulp_fiction.jpg', desc: 'Quentin Tarantino en su máxima expresión.' },
    { rank: 8, title: 'Los Soprano', type: 'Serie', year: '1999', rating: '9.2', imageUrl: '/images/sopranos.jpg', desc: 'El origen de la edad de oro de la televisión.' },
    { rank: 9, title: 'Parasite', type: 'Película', year: '2019', rating: '8.5', imageUrl: '/images/parasite.jpg', desc: 'Una sátira social magistral y ganadora del Oscar.' },
    { rank: 10, title: 'Better Call Saul', type: 'Serie', year: '2015', rating: '8.9', imageUrl: '/images/better_call_saul.jpg', desc: 'El spin-off que logró alcanzar (o superar) a su predecesor.' },
];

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
