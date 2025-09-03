// LoginModal.jsx
import React from "react";
import GoogleLoginComponent from "./GoogleLoginComponent";
import FacebookLoginComponent from "./FacebookLoginComponent";
import "./LoginModal.css";

function LoginModal({ isOpen, onClose }) {
  if (!isOpen) return null; // Don't render if modal is not open

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>X</button>
        <h2>Login Options</h2>
        <GoogleLoginComponent />
        <FacebookLoginComponent />
      </div>
    </div>
  );
}

export default LoginModal;
