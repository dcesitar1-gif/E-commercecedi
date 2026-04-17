import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("login");

  if (!user) {
    if (view === "login") {
      return (
        <Login 
          onLogin={setUser}
          goToRegister={() => setView("register")}
        />
      );
    } else {
      return (
        <Register 
          onRegister={setUser}
          goToLogin={() => setView("login")}
        />
      );
    }
  }

  return (
    <div className="fade-in">
      <Navbar onLogout={() => setUser(null)} />

      <h1 style={{ textAlign: 'center' }}>
        Bienvenido {user} 
      </h1>

      <Home />
      <Cart />

      <p style={{
        textAlign: 'center',
        marginTop: '40px',
        color: '#94a3b8'
      }}>
        Creado por Cesar Diaz Solsol - 2026 
      </p>
    </div>
  );
}

export default App;