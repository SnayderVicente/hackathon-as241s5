function EditModal({ titulo, campos, valores, onChange, onGuardar, onCerrar }) {
    return (
        <div style={overlayStyle}>
        <div style={modalStyle}>
            <h3>{titulo}</h3>
            <form onSubmit={(e) => { e.preventDefault(); onGuardar(); }}>
            {campos.map((campo) => (
                <div key={campo.name} style={{ marginBottom: '10px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>
                    {campo.label}
                </label>
                <input
                    type={campo.type || 'text'}
                    step={campo.step}
                    min={campo.min}
                    value={valores[campo.name] ?? ''}
                    onChange={(e) => onChange(campo.name, e.target.value)}
                    style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                    required={campo.required}
                />
                </div>
            ))}
            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                <button type="submit" style={{ background: '#2563eb', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Guardar
                </button>
                <button type="button" onClick={onCerrar} style={{ background: '#6b7280', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Cancelar
                </button>
            </div>
            </form>
        </div>
        </div>
    );
    }

    const overlayStyle = {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    };

    const modalStyle = {
    background: 'white',
    padding: '24px',
    borderRadius: '8px',
    width: '400px',
    maxWidth: '90%',
    };

export default EditModal;