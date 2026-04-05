import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:8080/api'
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getProducts = () => API.get('/products');
export const getProductById = (id) => API.get(`/products/${id}`);
export const searchProducts = (name) => API.get(`/products/search?name=${name}`);
export const getCategories = () => API.get('/categories');
export const placeOrder = (userId, data) => API.post(`/orders/place/${userId}`, data);
export const getUserOrders = (userId) => API.get(`/orders/user/${userId}`);
export const cancelOrder = (orderId) => API.put(`/orders/${orderId}/cancel`);

export default API;