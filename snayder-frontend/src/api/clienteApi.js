import axios from 'axios';

const clienteApi = axios.create({
  baseURL: 'http://localhost:8081/api/clientes',
});

export default clienteApi;