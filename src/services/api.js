const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5050/api';
const TOKEN_KEY = 'moviehub_admin_token';

const request = async (path, options = {}) => {
    const token = localStorage.getItem(TOKEN_KEY);

    const response = await fetch(`${API_URL}${path}`, {
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        },
        ...options,
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(payload.message || 'No se pudo completar la solicitud.');
    }

    return payload;
};

export const authApi = {
    login: async (credentials) => {
        const payload = await request('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
        });

        localStorage.setItem(TOKEN_KEY, payload.token);
        localStorage.setItem('moviehub_admin_user', JSON.stringify(payload.user));
        return payload;
    },
    logout: () => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem('moviehub_admin_user');
    },
    getToken: () => localStorage.getItem(TOKEN_KEY),
    getUser: () => {
        const user = localStorage.getItem('moviehub_admin_user');
        return user ? JSON.parse(user) : null;
    },
};

export const contentApi = {
    getAll: (params = '') => request(`/contents${params}`),
    create: (content) =>
        request('/contents', {
            method: 'POST',
            body: JSON.stringify(content),
        }),
    update: (id, content) =>
        request(`/contents/${id}`, {
            method: 'PUT',
            body: JSON.stringify(content),
        }),
    remove: (id) =>
        request(`/contents/${id}`, {
            method: 'DELETE',
        }),
};

export const recommendationApi = {
    create: (recommendation) =>
        request('/recommendations', {
            method: 'POST',
            body: JSON.stringify(recommendation),
        }),
};
