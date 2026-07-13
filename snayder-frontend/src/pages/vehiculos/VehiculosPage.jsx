import { useEffect, useState } from 'react';
import vehiculoApi from '../../api/vehiculoApi';
import EditModal from '../../components/EditModal';

    function VehiculosPage() {
    const [vehiculos, setVehiculos] = useState([]);
    const [form, setForm] = useState({
        placa: '',
        marca: '',
        modelo: '',
        anio: '',
        color: '',
        precioPorDia: '',
    });
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState('');
    const [editando, setEditando] = useState(null);
    const [formEdit, setFormEdit] = useState({});

    const cargarVehiculos = async () => {
        setCargando(true);
        try {
        const respuesta = await vehiculoApi.get('');
        setVehiculos(respuesta.data);
        } catch (err) {
        setError('Error al cargar vehiculos');
        } finally {
        setCargando(false);
        }
    };

    useEffect(() => {
        cargarVehiculos();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
        await vehiculoApi.post('', {
            ...form,
            anio: Number(form.anio),
            precioPorDia: Number(form.precioPorDia),
        });
        setForm({ placa: '', marca: '', modelo: '', anio: '', color: '', precioPorDia: '' });
        cargarVehiculos();
        } catch (err) {
        setError('Error al crear vehiculo. Verifica los datos.');
        }
    };

    const handleEliminar = async (id) => {
        try {
        await vehiculoApi.delete(`/${id}`);
        cargarVehiculos();
        } catch (err) {
        setError('Error al eliminar vehiculo');
        }
    };

    const handleReactivar = async (id) => {
        try {
        await vehiculoApi.patch(`/${id}/reactivar`);
        cargarVehiculos();
        } catch (err) {
        setError('Error al reactivar vehiculo');
        }
    };

    const abrirEdicion = (vehiculo) => {
    setEditando(vehiculo.id);
    setFormEdit({
        placa: vehiculo.placa,
        marca: vehiculo.marca,
        modelo: vehiculo.modelo,
        anio: vehiculo.anio,
        color: vehiculo.color,
        precioPorDia: vehiculo.precioPorDia,
    });
    };

    const handleChangeEdit = (campo, valor) => {
    setFormEdit({ ...formEdit, [campo]: valor });
    };

    const guardarEdicion = async () => {
    try {
        await vehiculoApi.put(`/${editando}`, {
        ...formEdit,
        anio: Number(formEdit.anio),
        precioPorDia: Number(formEdit.precioPorDia),
        });
        setEditando(null);
        cargarVehiculos();
    } catch (err) {
        setError('Error al actualizar vehiculo');
    }
    };

    return (
        <div>
        <h2>Vehiculos</h2>

        <form onSubmit={handleSubmit}>
            <input name="placa" placeholder="Placa" value={form.placa} onChange={handleChange} required />
            <input name="marca" placeholder="Marca" value={form.marca} onChange={handleChange} required />
            <input name="modelo" placeholder="Modelo" value={form.modelo} onChange={handleChange} required />
            <input name="anio" type="number" min="1990"max={new Date().getFullYear() + 1} placeholder="Anio" value={form.anio} onChange={handleChange}required/>
            <input name="color" placeholder="Color" value={form.color} onChange={handleChange} />
            <input name="precioPorDia" type="number" step="0.01" min="0.01" placeholder="Precio por dia (S/.)" value={form.precioPorDia} onChange={handleChange} required />
            <button type="submit">Crear Vehiculo</button>
        </form>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {cargando && <p>Cargando...</p>}

        <table border="1" cellPadding="8" style={{ marginTop: '20px', width: '100%' }}>
            <thead>
            <tr>
                <th>ID</th>
                <th>Placa</th>
                <th>Marca</th>
                <th>Modelo</th>
                <th>Anio</th>
                <th>Color</th>
                <th>Precio/Dia (S/.)</th>
                <th>Estado</th>
                <th>Acciones</th>
            </tr>
            </thead>
            <tbody>
            {vehiculos.map((vehiculo) => (
                <tr key={vehiculo.id}>
                <td>{vehiculo.id}</td>
                <td>{vehiculo.placa}</td>
                <td>{vehiculo.marca}</td>
                <td>{vehiculo.modelo}</td>
                <td>{vehiculo.anio}</td>
                <td>{vehiculo.color}</td>
                <td>S/. {vehiculo.precioPorDia}</td>
                <td>{vehiculo.estado}</td>
                <td>
                    <button onClick={() => abrirEdicion(vehiculo)}>Editar</button>{' '}
                    {vehiculo.estado === 'DISPONIBLE' ? (
                        <button onClick={() => handleEliminar(vehiculo.id)}>Eliminar</button>
                    ) : (
                        <button onClick={() => handleReactivar(vehiculo.id)}>Reactivar</button>
                    )}
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        {editando && (
            <EditModal
                titulo="Editar Vehiculo"
                campos={[
                { name: 'placa', label: 'Placa', required: true },
                { name: 'marca', label: 'Marca', required: true },
                { name: 'modelo', label: 'Modelo', required: true },
                { name: 'anio', label: 'Anio', type: 'number', required: true },
                { name: 'color', label: 'Color' },
                { name: 'precioPorDia', label: 'Precio por dia (S/.)', type: 'number', step: '0.01', min: '0.01', required: true },
                ]}
                valores={formEdit}
                onChange={handleChangeEdit}
                onGuardar={guardarEdicion}
                onCerrar={() => setEditando(null)}
            />
            )}
        </div>
    );
    }

export default VehiculosPage;