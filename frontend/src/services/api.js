import axios from 'axios';

const API = axios.create({
    baseURL: 'http://sece-winter-internship.onrender.com' || 'https://localhost:3000',
    withCredentials: true,
});

export default API;