// src/App.jsx
import React from "react";
import ModalForm from "./components/ModalForm";

export default function App() {
  return (
    <div className="app-container d-flex flex-column justify-content-center align-items-center min-vh-100 text-white text-center">
      <h1 className="mb-4">React Bootstrap Modal with Form</h1>
      <ModalForm />
    </div>
  );
}
