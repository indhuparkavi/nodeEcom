import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authApi = {
    login: (payload: { contact?: string; email?: string; password: string }) =>
        api.post('/login', payload).then((res) => res.data),
    signup: (payload: any) => api.post('/customer/signUp', payload).then((res) => res.data),
};

export const apiGet = async <T = any>(url: string) => {
    const res = await api.get(url);
    return res.data?.data ?? res.data;
};

export const apiPost = async <T = any>(url: string, payload: any) => {
    const res = await api.post(url, payload);
    return res.data?.data ?? res.data;
};

export const apiPut = async <T = any>(url: string, payload: any) => {
    const res = await api.put(url, payload);
    return res.data?.data ?? res.data;
};

export const apiDelete = async <T = any>(url: string, id: string) => {
    const res = await api.delete(`${url}/${id}`);
    return res.data?.data ?? res.data;
};

export default api;
