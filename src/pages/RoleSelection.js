// src/pages/RoleSelection.js
import React from "react";
import { useNavigate } from "react-router-dom";

export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      {/* Logo visible en haut */}
      <img src="/logo.png" alt="Proxya Logo" style={styles.logo} />

      {/* Titre principal */}
      <h1 style={styles.title}>Choisissez votre rôle</h1>

      {/* Deux conteneurs : Prestataire et Client */}
      <div style={styles.rolesContainer}>
        {/* Prestataire */}
        <div style={styles.roleBox}>
          <h2 style={styles.roleTitle}>Prestataire</h2>
          <ul style={styles.list}>
            <li>Générez des revenus selon vos compétences</li>
            <li>Recevez des demandes ciblées</li>
            <li>Gérez votre emploi du temps</li>
            <li>Développez votre visibilité</li>
          </ul>
          <button style={styles.button} onClick={() => navigate("/prestataire/login")}>
            Continuer en tant que Prestataire
          </button>
        </div>

        {/* Client */}
        <div style={styles.roleBox}>
          <h2 style={styles.roleTitle}>Client</h2>
          <ul style={styles.list}>
            <li>Trouvez rapidement des prestataires fiables</li>
            <li>Comparez les niveaux d'expertise</li>
            <li>Discutez facilement et fixez un rendez-vous</li>
            <li>Notez les services reçus</li>
          </ul>
          <button style={styles.button} onClick={() => navigate("/client/login")}>
            Continuer en tant que Client
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#FFF5E1",
    padding: 20,
    textAlign: "center",
  },
  logo: {
    width: 100,
    height: "auto",
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 40,
  },
  rolesContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 30,
  },
  roleBox: {
    backgroundColor: "#fff",
    border: "2px solid #C7EA46",
    borderRadius: 20,
    padding: 25,
    width: 320,
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  roleTitle: {
    fontSize: 22,
    marginBottom: 15,
    color: "#333",
  },
  list: {
    textAlign: "left",
    marginBottom: 20,
    paddingLeft: 20,
    lineHeight: 1.6,
    color: "#444",
  },
  button: {
    backgroundColor: "#C7EA46",
    color: "#000",
    padding: "10px 20px",
    fontSize: 16,
    borderRadius: 25,
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
