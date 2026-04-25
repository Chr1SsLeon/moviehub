import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Database, FileText, LogIn, LogOut, Pencil, Plus, Server, Trash2, XCircle } from 'lucide-react';
import { catalogData } from '../data/catalogData';
import { authApi, contentApi } from '../services/api';

const emptyForm = {
    title: '',
    type: 'Película',
    genre: '',
    year: '',
    rating: 8,
    synopsis: '',
    imageUrl: '/images/hero-bg.jpg',
    isTop10: false,
    rank: '',
};

const endpoints = [
    { method: 'GET', path: '/api/contents', label: 'Listar catálogo' },
    { method: 'POST', path: '/api/contents', label: 'Crear contenido' },
    { method: 'PUT', path: '/api/contents/:id', label: 'Editar contenido' },
    { method: 'DELETE', path: '/api/contents/:id', label: 'Eliminar contenido' },
    { method: 'GET', path: '/api/reviews', label: 'CRUD de reseñas' },
    { method: 'GET', path: '/api/recommendations', label: 'CRUD de recomendaciones' },
];

const AdminBackend = () => {
    const [contents, setContents] = useState(catalogData);
    const [formData, setFormData] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [user, setUser] = useState(authApi.getUser());
    const [loginForm, setLoginForm] = useState({
        email: 'admin@moviehub.test',
        password: 'moviehub123',
    });
    const [status, setStatus] = useState({
        connected: false,
        message: 'Comprobando conexión con la API...',
    });

    const isEditingLocalData = editingId?.startsWith('local-');
    const isAuthenticated = Boolean(user && authApi.getToken());

    const topCount = useMemo(() => contents.filter((item) => item.isTop10).length, [contents]);

    const loadContents = () => {
        contentApi
            .getAll()
            .then((response) => {
                setContents(response.data);
                setStatus({ connected: true, message: 'API conectada. Los cambios se guardan correctamente.' });
            })
            .catch((error) => {
                setContents(catalogData);
                setStatus({
                    connected: false,
                    message: error.message || 'No se pudo cargar el catálogo desde la API.',
                });
            });
    };

    useEffect(() => {
        loadContents();
    }, []);

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;
        setFormData((current) => ({
            ...current,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleLoginChange = (event) => {
        const { name, value } = event.target;
        setLoginForm((current) => ({ ...current, [name]: value }));
    };

    const handleLogin = async (event) => {
        event.preventDefault();

        try {
            const response = await authApi.login(loginForm);
            setUser(response.user);
            setStatus({
                connected: status.connected,
                message: `Sesión iniciada como ${response.user.email}. Ya puedes crear, editar y eliminar.`,
            });
        } catch (error) {
            setStatus({ connected: false, message: error.message });
        }
    };

    const handleLogout = () => {
        authApi.logout();
        setUser(null);
        resetForm();
        setStatus({
            connected: status.connected,
            message: 'Sesión cerrada. Inicia sesión para modificar películas.',
        });
    };

    const resetForm = () => {
        setFormData(emptyForm);
        setEditingId(null);
    };

    const handleEdit = (item) => {
        setEditingId(item._id);
        setFormData({
            title: item.title,
            type: item.type,
            genre: item.genre,
            year: item.year,
            rating: item.rating,
            synopsis: item.synopsis,
            imageUrl: item.imageUrl,
            isTop10: Boolean(item.isTop10),
            rank: item.rank || '',
        });
    };

    const buildPayload = () => ({
        ...formData,
        rating: Number(formData.rating),
        rank: formData.isTop10 && formData.rank ? Number(formData.rank) : null,
    });

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!isAuthenticated) {
            setStatus({
                connected: status.connected,
                message: 'Primero inicia sesión para modificar el catálogo.',
            });
            return;
        }

        if (!status.connected) {
            setStatus({
                connected: false,
                message: 'La API no está disponible. Revisa que el servidor esté encendido.',
            });
            return;
        }

        try {
            if (editingId) {
                await contentApi.update(editingId, buildPayload());
            } else {
                await contentApi.create(buildPayload());
            }

            resetForm();
            loadContents();
        } catch (error) {
            setStatus({ connected: false, message: error.message });
        }
    };

    const handleDelete = async (id) => {
        if (!isAuthenticated) {
            setStatus({
                connected: status.connected,
                message: 'Primero inicia sesión para eliminar películas.',
            });
            return;
        }

        if (!status.connected || id.startsWith('local-')) {
            setStatus({
                connected: false,
                message: 'La API no está disponible. Revisa que el servidor esté encendido.',
            });
            return;
        }

        try {
            await contentApi.remove(id);
            loadContents();
        } catch (error) {
            setStatus({ connected: false, message: error.message });
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                    <div className="flex items-center gap-3 text-blue-400 font-semibold mb-3">
                        <Server className="w-5 h-5" />
                        Administración
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Panel MovieHub</h1>
                    <p className="text-xl text-slate-400 max-w-3xl">
                        Gestiona el catálogo de películas y series: crea nuevos títulos, actualiza su información y elimina registros desde un solo lugar.
                    </p>
                </div>

                <div className="space-y-3 lg:max-w-md">
                    <div className={`flex items-center gap-3 rounded-xl border px-5 py-4 ${status.connected
                            ? 'bg-green-500/10 border-green-500/40 text-green-300'
                            : 'bg-yellow-500/10 border-yellow-500/40 text-yellow-200'
                        }`}>
                        {status.connected ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                        <span className="text-sm font-medium">{status.message}</span>
                    </div>
                    {isAuthenticated && (
                        <button onClick={handleLogout} className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-4 py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2">
                            <LogOut className="w-4 h-4" />
                            Cerrar sesión
                        </button>
                    )}
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-4 mb-10">
                {[
                    { label: 'Colecciones', value: '3', icon: Database },
                    { label: 'Contenidos', value: contents.length, icon: FileText },
                    { label: 'Top 10 activos', value: topCount, icon: CheckCircle2 },
                    { label: 'Sesión', value: isAuthenticated ? 'Activa' : 'Login', icon: LogIn },
                ].map((metric) => (
                    <div key={metric.label} className="bg-slate-800/80 border border-slate-700/50 rounded-xl p-5">
                        <metric.icon className="w-6 h-6 text-blue-400 mb-4" />
                        <p className="text-sm text-slate-400">{metric.label}</p>
                        <p className="text-3xl font-black text-white">{metric.value}</p>
                    </div>
                ))}
            </div>

            {!isAuthenticated && (
                <form onSubmit={handleLogin} className="mb-8 bg-slate-800 border border-slate-700/50 rounded-xl p-6">
                    <div className="grid gap-4 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">Correo admin</label>
                            <input name="email" value={loginForm.email} onChange={handleLoginChange} className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">Contraseña</label>
                            <input name="password" value={loginForm.password} onChange={handleLoginChange} type="password" className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl transition-colors shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2">
                            <LogIn className="w-5 h-5" />
                            Entrar
                        </button>
                    </div>
                </form>
            )}

            <div className="grid gap-8 lg:grid-cols-[minmax(320px,420px)_1fr]">
                <form onSubmit={handleSubmit} className="bg-slate-800 border border-slate-700/50 rounded-xl p-6 h-fit">
                    <div className="flex items-center justify-between gap-4 mb-6">
                        <h2 className="text-2xl font-bold text-white">{editingId ? 'Editar contenido' : 'Nuevo contenido'}</h2>
                        {editingId && (
                            <button type="button" onClick={resetForm} className="text-sm text-blue-400 hover:text-blue-300">
                                Cancelar
                            </button>
                        )}
                    </div>

                    {isEditingLocalData && (
                        <p className="mb-5 rounded-lg border border-yellow-500/30 bg-yellow-500/10 px-4 py-3 text-sm text-yellow-100">
                            Este registro pertenece a la vista de respaldo. Enciende la API para guardar cambios.
                        </p>
                    )}

                    <div className="space-y-4">
                        <input name="title" value={formData.title} onChange={handleChange} placeholder="Título" required className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        <div className="grid grid-cols-2 gap-3">
                            <select name="type" value={formData.type} onChange={handleChange} className="bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option>Película</option>
                                <option>Serie</option>
                            </select>
                            <input name="year" value={formData.year} onChange={handleChange} placeholder="Año" required className="bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <input name="genre" value={formData.genre} onChange={handleChange} placeholder="Género" required className="bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            <input name="rating" value={formData.rating} onChange={handleChange} type="number" min="0" max="10" step="0.1" required className="bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="/images/poster.jpg" required className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        <textarea name="synopsis" value={formData.synopsis} onChange={handleChange} placeholder="Sinopsis" required rows="4" className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                        <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3">
                            <label className="flex items-center gap-3 text-slate-200">
                                <input name="isTop10" type="checkbox" checked={formData.isTop10} onChange={handleChange} className="w-4 h-4 accent-blue-600" />
                                Incluir en Top 10
                            </label>
                            <input name="rank" value={formData.rank} onChange={handleChange} type="number" min="1" max="10" placeholder="#" className="w-20 bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <button
                            type="submit"
                            disabled={!isAuthenticated || !status.connected}
                            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-400 disabled:shadow-none text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
                        >
                            {editingId ? <Pencil className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                            {editingId ? 'Guardar cambios' : 'Crear contenido'}
                        </button>
                        {!isAuthenticated && (
                            <p className="text-sm text-slate-400 text-center">
                                El formulario se activa después de iniciar sesión.
                            </p>
                        )}
                    </div>
                </form>

                <div className="space-y-8">
                    <div className="bg-slate-800 border border-slate-700/50 rounded-xl overflow-hidden">
                        <div className="p-6 border-b border-slate-700/50">
                            <h2 className="text-2xl font-bold text-white">Catálogo administrable</h2>
                            <p className="text-slate-400 mt-2">Selecciona un registro para editarlo o elimínalo directamente desde la lista.</p>
                        </div>
                        <div className="divide-y divide-slate-700/50">
                            {contents.slice(0, 8).map((item) => (
                                <div key={item._id} className="p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                    <div className="min-w-0">
                                        <h3 className="text-lg font-bold text-white truncate">{item.title}</h3>
                                        <p className="text-sm text-slate-400">{item.type} · {item.genre} · {item.year} · {item.rating}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button onClick={() => handleEdit(item)} className="h-10 w-10 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-blue-500 flex items-center justify-center" title="Editar">
                                            <Pencil className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(item._id)}
                                            disabled={!isAuthenticated || !status.connected}
                                            className="h-10 w-10 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-red-300 hover:border-red-500 disabled:text-slate-600 disabled:hover:border-slate-700 flex items-center justify-center"
                                            title="Eliminar"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid gap-3 md:grid-cols-2">
                        {endpoints.map((endpoint) => (
                            <div key={`${endpoint.method}-${endpoint.path}`} className="bg-slate-800/80 border border-slate-700/50 rounded-xl p-4">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="min-w-16 rounded-md bg-blue-600/20 px-3 py-1 text-xs font-black text-blue-300">{endpoint.method}</span>
                                    <span className="text-sm font-semibold text-white">{endpoint.label}</span>
                                </div>
                                <code className="text-sm text-slate-400 break-all">{endpoint.path}</code>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminBackend;
