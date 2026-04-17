import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true, // MANDATORY: This tells the browser to send cookies with requests
});

export default api;