import axios from 'axios';

const API = axios.create({
    baseURL: 'https://sece-winter-internship.onrender.com',
    withCredentials: true,
});

export default API;