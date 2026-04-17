import { useState } from 'react';

const Login = ({ onLogin, goToRegister }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (username && password) {
      onLogin(username);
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

        <h2 style={{
          color: '#38bdf8',
          fontSize: '28px',
          marginBottom: '10px',
          letterSpacing: '1px'
        }}>
          🔐 Login
        </h2>

        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '10px',
            border: 'none',
            outline: 'none',
            fontSize: '14px'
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
            border: 'none',
            outline: 'none',
            fontSize: '14px'
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: '100%',
            padding: '12px',
            background: '#38bdf8',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: '0.3s'
          }}
          onMouseOver={e => e.target.style.background = '#0ea5e9'}
          onMouseOut={e => e.target.style.background = '#38bdf8'}
        >
          Ingresar
        </button>

        <p style={{ fontSize: '14px' , color: '#38bdf8'}}>
           ¿No tienes cuenta?{" "}
          <span 
            onClick={goToRegister}
            style={{ color: '#38bdf8', cursor: 'pointer', fontWeight: 'bold' }}
         >
            Regístrate
         </span>
       </p>

      </div>
    </div>
  );
};

export default Login;