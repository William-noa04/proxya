// src/pages/RechercheCategorie.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const categories = [
  "Beauté/Esthétique",
  "Alimentation",
  "Éducation",
  "Événementiel",
  "Maintenance",
];

export default function RechercheCategorie() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const results = categories.filter((cat) =>
    cat.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Rechercher une catégorie</h2>
      <input
        type="text"
        placeholder="Ex: Éducation"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />
      <ul style={styles.list}>
        {results.map((cat, i) => (
          <li
            key={i}
            style={styles.item}
            onClick={() => alert(`Vous avez sélectionné : ${cat}`)}
          >
            {cat}
          </li>
        ))}
        {results.length === 0 && <li style={styles.noResult}>Aucun résultat</li>}
      </ul>
      <button style={styles.backBtn} onClick={() => navigate(-1)}>
        Retour
      </button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 480,
    margin: "20px auto",
    padding: 20,
    backgroundColor: "#FFF5E1",
    fontFamily: "Segoe UI, sans-serif",
  },
  title: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: "1.5px solid #8DC63F",
    marginBottom: 20,
    fontSize: 16,
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  item: {
    padding: 12,
    backgroundColor: "#fff",
    marginBottom: 10,
    borderRadius: 10,
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    cursor: "pointer",
    fontWeight: 600,
  },
  noResult: {
    textAlign: "center",
    color: "#999",
  },
  backBtn: {
    marginTop: 20,
    padding: 12,
    backgroundColor: "#8DC63F",
    color: "#fff",
    fontWeight: "bold",
    border: "none",
    borderRadius: 20,
    width: "100%",
    cursor: "pointer",
  },
};
