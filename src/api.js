import axios from 'axios';
export const api = axios.create({ baseURL: 'http://127.0.0.1:4000/api' });
console.log('>> API baseURL = http://127.0.0.1:4000/api');
