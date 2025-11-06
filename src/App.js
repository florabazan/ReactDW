import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from "react-router-dom";
import Step1Paciente from "./components/Step1Paciente";
import Step2Tutor from "./components/Step2Tutor";
import Step3Medica from "./components/Step3Medica";
import Step4Clinica from "./components/Step4Clinica";
import Step5Confirmacion from "./components/Step5Confirmacion";
import IndexPage from "./pages/IndexPage";
import LoginPage from "./pages/LoginPage";
import ComprobantesPage from "./pages/ComprobantesPage";
import "./App.css";

// -----------------------------
// FORMULARIO DE ENTREVISTA
// -----------------------------
function EntrevistaForm() {
  const [step, setStep] = useState(1);

  const nextStep = () => {
    if (step < 5) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div
      className="form-container"
      style={{
        backgroundColor: "#fdf6fb",
        padding: "40px 30px",
        borderRadius: "25px",
        border: "3px solid #e5cff7",
        width: "480px",
        margin: "50px auto",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
        fontFamily: "Arial, sans-serif",
        color: "#000",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#4b2e83", marginBottom: "25px" }}>
        Entrevista Tika
      </h2>

      {/* Indicador de pasos */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "30px",
          position: "relative",
        }}
      >
        <div
          style={{
            content: "",
            position: "absolute",
            top: "50%",
            left: "10%",
            right: "10%",
            height: "4px",
            backgroundColor: "#e0d6f7",
            transform: "translateY(-50%)",
          }}
        ></div>

        {[1, 2, 3, 4, 5].map((num) => (
          <div
            key={num}
            style={{
              backgroundColor: step >= num ? "#d79ce7" : "#e0d6f7",
              zIndex: 1,
              width: "30px",
              height: "30px",
              borderRadius: "50%",
              textAlign: "center",
              lineHeight: "30px",
              fontWeight: "bold",
              color: "#fff",
            }}
          >
            {num}
          </div>
        ))}
      </div>

      {step === 1 && <Step1Paciente nextStep={nextStep} />}
      {step === 2 && <Step2Tutor nextStep={nextStep} prevStep={prevStep} />}
      {step === 3 && <Step3Medica nextStep={nextStep} prevStep={prevStep} />}
      {step === 4 && <Step4Clinica nextStep={nextStep} prevStep={prevStep} />}
      {step === 5 && <Step5Confirmacion prevStep={prevStep} />}
    </div>
  );
}

// -----------------------------
// APP PRINCIPAL
// -----------------------------
function AppContent() {
  const location = useLocation();

  // Solo mostrar el nav si NO estamos en "/" o "/login"
  const hideNav = location.pathname === "/" || location.pathname === "/login";

  return (
    <>
      {!hideNav && (
        <nav
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            backgroundColor: "#d8b4fe",
            padding: "15px",
            borderBottom: "3px solid #a855f7",
          }}
        >
          <NavLink
            to="/entrevista"
            style={({ isActive }) => ({
              color: isActive ? "#4b2e83" : "white",
              textDecoration: isActive ? "underline" : "none",
              fontWeight: "bold",
            })}
          >
            Entrevista
          </NavLink>

          <NavLink
            to="/comprobantes"
            style={({ isActive }) => ({
              color: isActive ? "#4b2e83" : "white",
              textDecoration: isActive ? "underline" : "none",
              fontWeight: "bold",
            })}
          >
            Comprobantes
          </NavLink>
        </nav>
      )}

      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/entrevista" element={<EntrevistaForm />} />
        <Route path="/comprobantes" element={<ComprobantesPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}