import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ClientesPage from './pages/clientes/ClientesPage';
import VehiculosPage from './pages/vehiculos/VehiculosPage';
import AlquileresPage from './pages/alquileres/AlquileresPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="navbar">
          <h1>Hackathon AS241S5 - Alquiler de Vehiculos</h1>
          <div className="nav-links">
            <Link to="/clientes">Clientes</Link>
            <Link to="/vehiculos">Vehiculos</Link>
            <Link to="/alquileres">Alquileres</Link>
          </div>
        </nav>

        <main className="content">
          <Routes>
            <Route path="/" element={<ClientesPage />} />
            <Route path="/clientes" element={<ClientesPage />} />
            <Route path="/vehiculos" element={<VehiculosPage />} />
            <Route path="/alquileres" element={<AlquileresPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;