import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={{
      borderRadius: '15px',
      overflow: 'hidden',
      width: '260px',
      background: '#020617',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }}
    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
    >

      <img 
        src={product.image} 
        alt={product.name} 
        style={{ width: '100%', height: '180px', objectFit: 'cover' }}
      />

      <div style={{
        padding: '15px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flex: 1
      }}>
        <h3 style={{ color: '#fff' }}>
        {product.name}
        </h3>

        <p style={{ color: '#38bdf8', fontWeight: 'bold' }}>
          S/. {product.price}
        </p>

        <p style={{ fontSize: '14px', color: '#94a3b8' }}>
          {product.description}
        </p>

        <button
          onClick={() => addToCart(product)}
          style={{
            background: '#38bdf8',
            color: '#000',
            border: 'none',
            padding: '10px',
            borderRadius: '8px',
            width: '100%',
            marginTop: '15px',
            cursor: 'pointer'
          }}
        >
          Agregar
        </button>
      </div>
    </div>
  );
};

export default ProductCard;