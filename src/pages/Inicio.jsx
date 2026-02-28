import { Link } from 'react-router-dom';
import { Play, List } from 'lucide-react';

const Inicio = () => {
    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                {/* Background Image/Gradient */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10" />
                    <img
                        src="/images/hero-bg.jpg"
                        alt="Cinema background"
                        className="w-full h-full object-cover opacity-50"
                    />
                </div>

                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="max-w-2xl">
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6">
                            Descubre tu <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                                próxima obsesión
                            </span>
                        </h1>
                        <p className="text-xl text-slate-300 mb-10 max-w-lg leading-relaxed">
                            Un catálogo personal cuidadosamente curado con las mejores películas y series que tienes que ver al menos una vez en la vida.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/catalogo" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2 group">
                                <Play className="w-5 h-5 group-hover:scale-110 transition" fill="currentColor" />
                                Explorar Catálogo
                            </Link>
                            <Link to="/top10" className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2">
                                <List className="w-5 h-5" />
                                Ver el Top 10
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Summary Section */}
            <section className="py-24 bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white mb-6">¿Qué encontrarás aquí?</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-16">
                        No es Netflix, no es Amazon Prime. Es una selección personal de obras maestras, clásicos modernos y joyas ocultas de la televisión y el cine.
                    </p>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: 'Selección Premium', desc: 'Solo obras con alta calificación y valor artístico o entretenido.' },
                            { title: 'Sin relleno', desc: 'Olvídate de buscar por horas. Si está aquí, vale tu tiempo totalmente.' },
                            { title: 'Recomendaciones a medida', desc: 'Usa nuestro recomendador si no sabes qué ver esta noche.' }
                        ].map((feature, i) => (
                            <div key={i} className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                                <p className="text-slate-400">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Inicio;
