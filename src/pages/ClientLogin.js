// src/pages/ClientLogin.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function ClientLogin() {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, motDePasse);
      navigate("/client/home");
    } catch (err) {
      setErreur("Échec de la connexion. Vérifiez vos identifiants.");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <img src="/logo.png" alt="Logo" style={styles.logo} />
        <h2>Connexion Client</h2>

        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            style={styles.input}
          />
          <input
            type="password"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            placeholder="Mot de passe"
            required
            style={styles.input}
          />
          {erreur && <p style={styles.error}>{erreur}</p>}
          <button type="submit" style={styles.button}>
            Connexion
          </button>
        </form>

        <p style={styles.linkText}>
          Pas encore de compte ?{" "}
          <span
            style={styles.link}
            onClick={() => navigate("/client/register")}
          >
            S’inscrire
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#FFF5E1",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  container: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 30,
    maxWidth: 400,
    width: "100%",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  logo: {
    width: 100,
    marginBottom: 20,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 15,
    marginTop: 10,
  },
  input: {
    padding: 12,
    borderRadius: 8,
    border: "1px solid #ccc",
    fontSize: 16,
    width: "100%",
  },
  button: {
    backgroundColor: "#C7EA46",
    border: "none",
    borderRadius: 25,
    padding: 12,
    fontWeight: "bold",
    fontSize: 16,
    cursor: "pointer",
  },
  error: {
    color: "red",
    fontSize: 14,
    marginTop: 0,
  },
  linkText: {
    marginTop: 20,
    fontSize: 14,
    color: "#555",
  },
  link: {
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer",
    textDecoration: "underline",
  },
};
