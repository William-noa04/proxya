import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";

export default function ClientRegister() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [age, setAge] = useState("");
  const [localisation, setLocalisation] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, motDePasse);
      const user = userCredential.user;

      await setDoc(doc(db, "clients", user.uid), {
        nom,
        prenom,
        age,
        localisation,
        telephone,
        email,
        createdAt: new Date(),
      });

      navigate("/client/home");
    } catch (err) {
      setErreur("Erreur lors de l'inscription. Veuillez réessayer.");
      console.error(err);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <img src="/logo.png" alt="Logo" style={styles.logo} />
        <h2>Créer un compte Client</h2>
        <form onSubmit={handleRegister} style={styles.form}>
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Nom"
            required
            style={styles.input}
          />
          <input
            type="text"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            placeholder="Prénom"
            required
            style={styles.input}
          />
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Âge"
            required
            style={styles.input}
            min={1}
          />
          <input
            type="text"
            value={localisation}
            onChange={(e) => setLocalisation(e.target.value)}
            placeholder="Localisation"
            required
            style={styles.input}
          />
          <input
            type="tel"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            placeholder="Numéro de téléphone"
            required
            style={styles.input}
            pattern="[0-9]{9,15}"
            title="Entrez un numéro valide (9 à 15 chiffres)"
          />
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
            S’inscrire
          </button>
        </form>
        <p style={styles.linkText}>
          Déjà un compte ?{" "}
          <span style={styles.link} onClick={() => navigate("/client/login")}>
            Connexion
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
