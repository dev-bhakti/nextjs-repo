import axios from 'axios';

const api = axios.create({
    baseURL: '/api-server',
});

export default api;
