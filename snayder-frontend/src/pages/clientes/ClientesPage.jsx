import { useEffect, useState } from 'react';
import clienteApi from '../../api/clienteApi';
import EditModal from '../../components/EditModal';

function ClientesPage() {
    const [clientes, setClientes] = useState([]);
    const [form, setForm] = useState({
        dni: '',
        nombres: '',
        apellidos: '',
        celular: '',
        correo: '',
        licencia: '',
    });
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState('');
    const [editando, setEditando] = useState(null);
    const [formEdit, setFormEdit] = useState({});

    const cargarClientes = async () => {
        setCargando(true);
        try {
        const respuesta = await clienteApi.get('');
        setClientes(respuesta.data);
        } catch (err) {
        setError('Error al cargar clientes');
        } finally {
        setCargando(false);
        }
    };

    useEffect(() => {
        cargarClientes();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
        await clienteApi.post('', form);
        setForm({ dni: '', nombres: '', apellidos: '', celular: '', correo: '', licencia: '' });
        cargarClientes();
        } catch (err) {
        setError('Error al crear cliente. Verifica los datos.');
        }
    };

    const handleEliminar = async (id) => {
        try {
        await clienteApi.delete(`/${id}`);
        cargarClientes();
        } catch (err) {
        setError('Error al eliminar cliente');
        }
    };

    const handleReactivar = async (id) => {
        try {
        await clienteApi.patch(`/${id}/reactivar`);
        cargarClientes();
        } catch (err) {
        setError('Error al reactivar cliente');
        }
    };

    const abrirEdicion = (cliente) => {
    setEditando(cliente.id);
    setFormEdit({
        dni: cliente.dni,
        nombres: cliente.nombres,
        apellidos: cliente.apellidos,
        celular: cliente.celular,
        correo: cliente.correo,
        licencia: cliente.licencia,
    });
    };

    const handleChangeEdit = (campo, valor) => {
    setFormEdit({ ...formEdit, [campo]: valor });
    };

    const guardarEdicion = async () => {
    try {
        await clienteApi.put(`/${editando}`, formEdit);
        setEditando(null);
        cargarClientes();
    } catch (err) {
        setError('Error al actualizar cliente');
    }
    };

    return (
        <div>
        <h2>Clientes</h2>

        <form onSubmit={handleSubmit}>
            <input name="dni" placeholder="DNI" value={form.dni} onChange={handleChange} required />
            <input name="nombres" placeholder="Nombres" value={form.nombres} onChange={handleChange} required />
            <input name="apellidos" placeholder="Apellidos" value={form.apellidos} onChange={handleChange} required />
            <input name="celular" placeholder="Celular" value={form.celular} onChange={handleChange} />
            <input name="correo" placeholder="Correo" value={form.correo} onChange={handleChange} />
            <input name="licencia" placeholder="Licencia" value={form.licencia} onChange={handleChange} />
            <button type="submit">Crear Cliente</button>
        </form>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {cargando && <p>Cargando...</p>}

        <table border="1" cellPadding="8" style={{ marginTop: '20px', width: '100%' }}>
            <thead>
            <tr>
                <th>ID</th>
                <th>DNI</th>
                <th>Nombres</th>
                <th>Apellidos</th>
                <th>Celular</th>
                <th>Correo</th>
                <th>Licencia</th>
                <th>Estado</th>
                <th>Acciones</th>
            </tr>
            </thead>
            <tbody>
            {clientes.map((cliente) => (
                <tr key={cliente.id}>
                <td>{cliente.id}</td>
                <td>{cliente.dni}</td>
                <td>{cliente.nombres}</td>
                <td>{cliente.apellidos}</td>
                <td>{cliente.celular}</td>
                <td>{cliente.correo}</td>
                <td>{cliente.licencia}</td>
                <td>{cliente.estado}</td>
                <td>
                    <button onClick={() => abrirEdicion(cliente)}>Editar</button>{' '}
                    {cliente.estado === 'ACTIVO' ? (
                        <button onClick={() => handleEliminar(cliente.id)}>Eliminar</button>
                    ) : (
                        <button onClick={() => handleReactivar(cliente.id)}>Reactivar</button>
                    )}
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
        {editando && (
            <EditModal
                titulo="Editar Cliente"
                campos={[
                { name: 'dni', label: 'DNI', required: true },
                { name: 'nombres', label: 'Nombres', required: true },
                { name: 'apellidos', label: 'Apellidos', required: true },
                { name: 'celular', label: 'Celular' },
                { name: 'correo', label: 'Correo' },
                { name: 'licencia', label: 'Licencia' },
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

export default ClientesPage;