import axios from 'axios';

// base da URL: https://api.themoviedb.org/3/
// URL da API: /movie/now_playing?api_key=9e5e7a6c7e9d4c9d4c9d4c9d4c9d4c9d&language=pt-BR

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3/',
});

export default api;