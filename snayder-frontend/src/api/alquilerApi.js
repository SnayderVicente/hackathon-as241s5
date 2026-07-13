import axios from 'axios';

const alquilerApi = axios.create({
  baseURL: 'http://localhost:8082/api/alquileres',
});

export default alquilerApi;