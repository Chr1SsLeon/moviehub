import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { recommendationApi } from '../services/api';

const Recomendador = () => {
    const [formData, setFormData] = useState({
        format: '',
        genre: '',
        mood: ''
    });

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitted(true);
        const suggestedTitle = formData.format === 'Película' ? 'Interstellar' : 'Breaking Bad';

        recommendationApi
            .create({ ...formData, suggestedTitle })
            .catch(() => null);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-12">
                <Sparkles className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h1 className="text-4xl font-extrabold text-white mb-4">¿No sabes qué ver?</h1>
                <p className="text-xl text-slate-400">
                    Dime qué se te antoja y te daré la recomendación perfecta.
                </p>
            </div>

            {!submitted ? (
                <form onSubmit={handleSubmit} className="bg-slate-800 p-8 rounded-2xl border border-slate-700/50 shadow-xl">

                    <div className="space-y-8">
                        {/* Formato */}
                        <div>
                            <label className="block text-lg font-medium text-white mb-3">
                                1. ¿Qué formato prefieres hoy?
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                {['Película', 'Serie'].map((opt) => (
                                    <label
                                        key={opt}
                                        className={`cursor-pointer p-4 text-center rounded-xl border-2 transition-all ${formData.format === opt
                                                ? 'border-blue-500 bg-blue-500/10 text-white'
                                                : 'border-slate-700 text-slate-400 hover:border-slate-500'
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="format"
                                            value={opt}
                                            className="hidden"
                                            onChange={handleChange}
                                            required
                                        />
                                        <span className="font-semibold">{opt}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Género */}
                        <div>
                            <label className="block text-lg font-medium text-white mb-3">
                                2. ¿De qué género tienes ganas?
                            </label>
                            <select
                                name="genre"
                                value={formData.genre}
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transiton-all"
                            >
                                <option value="" disabled>Selecciona un género...</option>
                                <option value="accion">Acción / Aventura</option>
                                <option value="ciencia_ficcion">Ciencia Ficción</option>
                                <option value="comedia">Comedia</option>
                                <option value="drama">Drama</option>
                                <option value="thriller">Thriller / Misterio</option>
                            </select>
                        </div>

                        {/* Mood */}
                        <div>
                            <label className="block text-lg font-medium text-white mb-3">
                                3. ¿Cuál es tu mood?
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {['Para pensar', 'Para llorar', 'Para reír', 'Para emocionarme'].map((opt) => (
                                    <label
                                        key={opt}
                                        className={`cursor-pointer p-3 text-center rounded-xl border border-slate-700 transition-all ${formData.mood === opt
                                                ? 'bg-blue-600 text-white border-blue-500'
                                                : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="mood"
                                            value={opt}
                                            className="hidden"
                                            onChange={handleChange}
                                            required
                                        />
                                        <span>{opt}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-blue-500/30 flex justify-center items-center gap-2"
                        >
                            <Sparkles className="w-5 h-5" />
                            Generar Recomendación
                        </button>
                    </div>
                </form>
            ) : (
                <div className="bg-slate-800 p-10 rounded-2xl border border-green-500/50 shadow-xl text-center">
                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Sparkles className="w-10 h-10 text-green-400" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-4">¡Tengo la opción perfecta!</h2>
                    <p className="text-slate-300 text-lg mb-8">
                        Basado en tus preferencias ({formData.format}, {formData.genre}, {formData.mood}), he evaluado el catálogo y te recomiendo que veas:
                    </p>

                    <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 inline-block mb-8">
                        <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                            {formData.format === 'Película' ? 'Interstellar' : 'Breaking Bad'}
                        </h3>
                    </div>

                    <div>
                        <button
                            onClick={() => setSubmitted(false)}
                            className="text-blue-400 hover:text-blue-300 font-medium underline"
                        >
                            Probar con otras opciones
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Recomendador;
