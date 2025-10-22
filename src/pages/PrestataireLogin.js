import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function PrestataireLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    motDePasse: "",
  });

  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, form.email, form.motDePasse);
      setLoading(false);
      navigate("/prestataire/home"); // ou autre page après login
    } catch (err) {
      setErreur("Email ou mot de passe incorrect");
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <img src="/logo.png" alt="Proxya Logo" style={styles.logo} />
        <h2>Connexion Prestataire</h2>

        {erreur && <p style={styles.error}>{erreur}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            style={styles.input}
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            style={styles.input}
            type="password"
            placeholder="Mot de passe"
            value={form.motDePasse}
            onChange={(e) => setForm({ ...form, motDePasse: e.target.value })}
            required
          />
          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <p style={styles.text}>
          Pas encore de compte ?{" "}
          <Link to="/prestataire/register" style={styles.link}>
            Inscrivez-vous
          </Link>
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
    marginTop: 10,
    padding: "12px 0",
    backgroundColor: "#C7EA46",
    border: "none",
    borderRadius: 25,
    fontWeight: "bold",
    fontSize: 18,
    color: "#344E41",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  error: {
    color: "red",
    fontSize: 14,
    marginTop: 0,
    marginBottom: 10,
  },
  text: {
    marginTop: 15,
    fontSize: 14,
    color: "#333",
  },
  link: {
    color: "#C7EA46",
    fontWeight: "bold",
    textDecoration: "none",
  },
};
