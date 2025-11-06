import { NavLink } from "react-router-dom";
import "./IndexPage.css";

function IndexPage() {
  return (
    <div
      className="landing-container"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL + "/tikalogo.png"})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "70%",
        backgroundPosition: "center",
        backgroundColor: "#ffffff",
        minHeight: "100vh",
      }}
    >
      <div className="overlay"></div>

      <main className="landing-content">
        <h1 className="landing-title">BIENVENIDOS A TIKA</h1>
        <p className="landing-subtitle">Tu espacio para aprender y crecer</p>

        <NavLink to="/login" className="btn-entrar">
          Iniciar sesión
        </NavLink>

        <section className="specialties">
          <div className="specialty-card">
            <h3>Fonoaudiología</h3>
            <p>Desarrollo del lenguaje y la comunicación.</p>
          </div>

          <div className="specialty-card">
            <h3>Psicopedagogía</h3>
            <p>Acompañamiento en los procesos de aprendizaje.</p>
          </div>

          <div className="specialty-card">
            <h3>Psicomotricidad</h3>
            <p>Integración del cuerpo, el movimiento y la emoción.</p>
          </div>

          <div className="specialty-card">
            <h3>Psicología Infantil</h3>
            <p>Bienestar emocional y fortalecimiento personal.</p>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <p>© 2025 Centro Terapéutico TIKA — Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default IndexPage;