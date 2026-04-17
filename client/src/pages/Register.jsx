import { useState } from 'react';

const Register = ({ onRegister, goToLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  const handleRegister = () => {
    if (username && password) {
      setShowPopup(true);

      setTimeout(() => {
        setShowPopup(false);
        goToLogin();
      }, 2000);

    } else {
      alert("Completa los campos");
    }
  };

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #020617, #0f172a)'
    }}>

      <div className="fade-in" style={{
        background: '#020617',
        padding: '40px 30px',
        borderRadius: '20px',
        width: '320px',
        boxShadow: '0 0 30px #38bdf8',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '15px'
      }}>

        <h2 style={{ color: '#38bdf8' }}>📝 Registro</h2>

        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '10px',
            border: 'none'
          }}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '10px',
            border: 'none'
          }}
        />

        <button
          onClick={handleRegister}
          style={{
            width: '100%',
            padding: '12px',
            background: '#22c55e',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Registrarse
        </button>

        <p style={{ fontSize: '14px', color: '#94a3b8' }}>
          ¿Ya tienes cuenta?{" "}
          <span 
            onClick={goToLogin}
            style={{ 
              color: '#38bdf8', 
              cursor: 'pointer', 
              fontWeight: 'bold' 
            }}
          >
            Inicia sesión
          </span>
        </p>

      </div>

      {/* POPUP */}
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
            boxShadow: '0 0 30px #38bdf8'
          }}>
            <h2 style={{ color: '#38bdf8' }}>
               Registro exitoso
            </h2>
            <p style={{ color: '#94a3b8' }}>
              Ahora inicia sesión 
            </p>
          </div>
        </div>
      )}

    </div>
  );
};

export default Register;