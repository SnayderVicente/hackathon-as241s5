import { useEffect, useState } from 'react';
import alquilerApi from '../../api/alquilerApi';
import clienteApi from '../../api/clienteApi';
import vehiculoApi from '../../api/vehiculoApi';
import EditModal from '../../components/EditModal';


    function AlquileresPage() {
    const [alquileres, setAlquileres] = useState([]);
    const [clientes, setClientes] = useState([]);
    const [vehiculos, setVehiculos] = useState([]);
    const [todosClientes, setTodosClientes] = useState([]);
    const [todosVehiculos, setTodosVehiculos] = useState([]);
    const [editando, setEditando] = useState(null);
    const [formEdit, setFormEdit] = useState({});
    const [form, setForm] = useState({
        clienteId: '',
        vehiculoId: '',
        dias: '',
        fechaInicio: '',
    });
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState('');

    const cargarAlquileres = async () => {
        setCargando(true);
        try {
        const respuesta = await alquilerApi.get('');
        setAlquileres(respuesta.data);
        } catch (err) {
        setError('Error al cargar alquileres');
        } finally {
        setCargando(false);
        }
    };

    const cargarClientesYVehiculos = async () => {
    try {
        const [respClientes, respVehiculos] = await Promise.all([
        clienteApi.get(''),
        vehiculoApi.get(''),
        ]);
        setTodosClientes(respClientes.data);
        setTodosVehiculos(respVehiculos.data);
        setClientes(respClientes.data.filter((c) => c.estado === 'ACTIVO'));
        setVehiculos(respVehiculos.data.filter((v) => v.estado === 'DISPONIBLE'));
    } catch (err) {
        setError('Error al cargar clientes/vehiculos');
    }
    };

    useEffect(() => {
        cargarAlquileres();
        cargarClientesYVehiculos();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
        await alquilerApi.post('', {
            ...form,
            dias: Number(form.dias),
        });
        setForm({ clienteId: '', vehiculoId: '', dias: '', fechaInicio: '' });
        cargarAlquileres();
        cargarClientesYVehiculos();
        } catch (err) {
        setError(err.response?.data?.message || 'Error al crear alquiler. Verifica los datos.');
        }
    };

    const handleEliminar = async (id) => {
        try {
        await alquilerApi.delete(`/${id}`);
        cargarAlquileres();
        } catch (err) {
        setError('Error al eliminar alquiler');
        }
    };

    const obtenerNombreCliente = (id) => {
    const cliente = todosClientes.find((c) => c.id === id);
    return cliente ? `${cliente.nombres} ${cliente.apellidos}` : id;
    };

    const obtenerNombreVehiculo = (id) => {
    const vehiculo = todosVehiculos.find((v) => v.id === id);
    return vehiculo ? `${vehiculo.marca} ${vehiculo.modelo} (${vehiculo.placa})` : id;
    };

    const abrirEdicion = (alquiler) => {
        setEditando(alquiler.id);
        setFormEdit({
            clienteId: alquiler.clienteId,
            vehiculoId: alquiler.vehiculoId,
            dias: alquiler.dias,
            fechaInicio: alquiler.fechaInicio,
        });
        };

    const handleChangeEdit = (campo, valor) => {
    setFormEdit({ ...formEdit, [campo]: valor });
    };

    const guardarEdicion = async () => {
    try {
        await alquilerApi.put(`/${editando}`, {
        ...formEdit,
        dias: Number(formEdit.dias),
        });
        setEditando(null);
        cargarAlquileres();
    } catch (err) {
        setError('Error al actualizar alquiler');
    }
    };

    return (
        <div>
        <h2>Alquileres</h2>

        <form onSubmit={handleSubmit}>
            <select name="clienteId" value={form.clienteId} onChange={handleChange} required>
            <option value="">Selecciona un cliente</option>
            {clientes.map((c) => (
                <option key={c.id} value={c.id}>
                {c.nombres} {c.apellidos} - {c.dni}
                </option>
            ))}
            </select>

            <select name="vehiculoId" value={form.vehiculoId} onChange={handleChange} required>
            <option value="">Selecciona un vehiculo</option>
            {vehiculos.map((v) => (
                <option key={v.id} value={v.id}>
                {v.marca} {v.modelo} - {v.placa} (S/. {v.precioPorDia}/dia)
                </option>
            ))}
            </select>

            <input name="dias" type="number" min="1" placeholder="Dias" value={form.dias} onChange={handleChange} required />
            <input name="fechaInicio" type="date" value={form.fechaInicio} onChange={handleChange} required />
            <button type="submit">Crear Alquiler</button>
        </form>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {cargando && <p>Cargando...</p>}

        <table border="1" cellPadding="8" style={{ marginTop: '20px', width: '100%' }}>
            <thead>
            <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Vehiculo</th>
                <th>Dias</th>
                <th>Fecha Inicio</th>
                <th>Fecha Fin</th>
                <th>Total (S/.)</th>
                <th>Estado</th>
                <th>Acciones</th>
            </tr>
            </thead>
            <tbody>
            {alquileres.map((alquiler) => (
                <tr key={alquiler.id}>
                <td>{alquiler.id}</td>
                <td>{obtenerNombreCliente(alquiler.clienteId)}</td>
                <td>{obtenerNombreVehiculo(alquiler.vehiculoId)}</td>
                <td>{alquiler.dias}</td>
                <td>{alquiler.fechaInicio}</td>
                <td>{alquiler.fechaFin}</td>
                <td>S/. {alquiler.total}</td>
                <td>{alquiler.estado}</td>
                <td>
                    <button onClick={() => abrirEdicion(alquiler)}>Editar</button>{' '}
                    {alquiler.estado === 'ACTIVO' && (
                        <button onClick={() => handleEliminar(alquiler.id)}>Finalizar</button>
                    )}
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
        {editando && (
        <EditModal
            titulo="Editar Alquiler"
            campos={[
            { name: 'dias', label: 'Dias', type: 'number', min: '1', required: true },
            { name: 'fechaInicio', label: 'Fecha Inicio', type: 'date', required: true },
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

export default AlquileresPage;