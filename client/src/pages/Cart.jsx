import { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, setCart } = useContext(CartContext);
  const [showPopup, setShowPopup] = useState(false);

  const total = cart.reduce((acc, product) => acc + product.price, 0);

  const handleBuy = () => {
    setShowPopup(true);
    setCart([]);

    setTimeout(() => {
      setShowPopup(false);
    }, 2000);
  };

  return (
    <div style={{ padding: '30px' }}>
      <h2 style={{ textAlign: 'center' }}>🛒 Carrito</h2>

      {cart.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#94a3b8' }}>
          Vacío
        </p>
      ) : (
        <>
          {/* PRODUCTOS */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '15px',
            justifyContent: 'center'
          }}>

            {cart.map((product, index) => (
              <div key={index} className="fade-in" style={{
                background: '#020617',
                borderRadius: '12px',
                padding: '10px',
                width: '220px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center'
              }}>

                <img 
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '120px',
                    objectFit: 'cover',
                    borderRadius: '10px'
                  }}
                />

                <h4 style={{ color: '#fff', marginTop: '10px' }}>
                  {product.name}
                </h4>

                <p style={{ color: '#38bdf8' }}>
                  S/. {product.price}
                </p>

                <button
                  onClick={() => removeFromCart(index)}
                  style={{
                    background: 'red',
                    color: '#fff',
                    border: 'none',
                    padding: '6px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    marginTop: '5px'
                  }}
                >
                  Eliminar
                </button>

              </div>
            ))}

          </div>

          {/* total y boton */}
          <div style={{
            marginTop: '30px',
            textAlign: 'center'
          }}>
            <h3 style={{ color: '#38bdf8' }}>
              Total: S/. {total}
            </h3>

            <button
              onClick={handleBuy}
              style={{
                background: '#22c55e',
                color: '#000',
                border: 'none',
                padding: '12px 20px',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: 'bold',
                marginTop: '10px'
              }}
            >
              Comprar
            </button>
          </div>
        </>
      )}

      {/* Popup */}
      {showPopup && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 999
        }}>
          <div style={{
            background: '#020617',
            padding: '30px',
            borderRadius: '15px',
            textAlign: 'center',
            boxShadow: '0 0 30px #22c55e'
          }}>
            <h2 style={{ color: '#22c55e' }}>
               Compra realizada
            </h2>
            <p style={{ color: '#94a3b8' }}>
              Gracias por tu compra 
            </p>
          </div>
        </div>
      )}

    </div>
  );
};

export default Cart;