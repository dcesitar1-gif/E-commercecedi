import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Navbar = ({ onLogout }) => {
  const { cart } = useContext(CartContext);

  return (
    <nav style={{
      background: '#020617',
      padding: '15px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: '1px solid #1e293b'
    }}>
      <h2 style={{ color: '#38bdf8' }}>E-Commercecedi</h2>

      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <span>🛒 {cart.length}</span>

        <button
          onClick={onLogout}
          style={{
            background: 'red',
            color: '#fff',
            border: 'none',
            padding: '6px 10px',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Cerrar sesión
        </button>
      </div>
    </nav>
  );
};

export default Navbar;