import React, { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import "./LoginPage.css";

function LoginPage() {
  const [usuario, setUsuario] = useState("");
  const [contraseña, setContraseña] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Validación simple
    if (usuario.trim() && contraseña.trim()) {
      // Redirige al formulario de entrevista
      navigate("/entrevista", { replace: true });
    } else {
      alert("Por favor, completá ambos campos.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Bienvenido a TIKA</h2>
        <p className="login-subtitle">
          Iniciá sesión para acceder a los módulos del sistema.
        </p>

        <form onSubmit={handleLogin} className="login-form">
          <label htmlFor="usuario">Usuario</label>
          <input
            id="usuario"
            type="text"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            placeholder="Ingrese su usuario"
          />

          <label htmlFor="contraseña">Contraseña</label>
          <input
            id="contraseña"
            type="password"
            value={contraseña}
            onChange={(e) => setContraseña(e.target.value)}
            placeholder="Ingrese su contraseña"
          />

          <button type="submit" className="btn-login">
            Entrar
          </button>
        </form>

        <div className="login-footer">
          <p>¿Volver al inicio?</p>
          <NavLink to="/" className="link-volver">
            ← Ir al inicio
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;