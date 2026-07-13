import axios from 'axios';

const vehiculoApi = axios.create({
  baseURL: 'http://localhost:8083/api/vehiculos',
});

export default vehiculoApi;