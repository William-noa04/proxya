import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { collection, addDoc } from "firebase/firestore";

const categoriesDisponibles = [
  "Beauté/Esthétique",
  "Alimentation",
  "Éducation",
  "Événementiel",
  "Maintenance",
];

const niveauxExpertise = ["Débutant", "Intermédiaire", "Professionnel"];

export default function PrestataireRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    age: "",
    adresse: "",
    email: "",
    telephone: "",
    motDePasse: "",
    categories: [],
    sousService: "",
    expertise: "",
    reseauxSociaux: "",
  });

  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheckboxChange = (categorie) => {
    setForm((prev) => {
      const newCategories = prev.categories.includes(categorie)
        ? prev.categories.filter((c) => c !== categorie)
        : [...prev.categories, categorie];
      return { ...prev, categories: newCategories };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur("");
    setLoading(true);

    if (
      !form.nom ||
      !form.prenom ||
      !form.age ||
      !form.adresse ||
      !form.email ||
      !form.telephone ||
      !form.motDePasse ||
      form.categories.length === 0 ||
      !form.expertise
    ) {
      setErreur("Veuillez remplir tous les champs obligatoires.");
      setLoading(false);
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.motDePasse
      );

      const user = userCredential.user;

      await updateProfile(user, {
        displayName: form.nom + " " + form.prenom,
      });

      await addDoc(collection(db, "prestataires"), {
        uid: user.uid,
        nom: form.nom,
        prenom: form.prenom,
        age: form.age,
        adresse: form.adresse,
        email: form.email,
        telephone: form.telephone,
        categories: form.categories,
        sousService: form.sousService,
        expertise: form.expertise,
        reseauxSociaux: form.reseauxSociaux,
        createdAt: new Date(),
      });

      setLoading(false);
      navigate("/prestataire/home");
    } catch (err) {
      setErreur(err.message);
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <img src="/logo.png" alt="Proxya Logo" style={styles.logo} />
        <h2>Inscription Prestataire</h2>

        {erreur && <p style={styles.error}>{erreur}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            style={styles.input}
            type="text"
            placeholder="Nom"
            value={form.nom}
            onChange={(e) => setForm({ ...form, nom: e.target.value })}
            required
          />
          <input
            style={styles.input}
            type="text"
            placeholder="Prénom"
            value={form.prenom}
            onChange={(e) => setForm({ ...form, prenom: e.target.value })}
            required
          />
          <input
            style={styles.input}
            type="number"
            placeholder="Âge"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            required
            min="18"
          />
          <input
            style={styles.input}
            type="text"
            placeholder="Adresse"
            value={form.adresse}
            onChange={(e) => setForm({ ...form, adresse: e.target.value })}
            required
          />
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
            type="tel"
            placeholder="Téléphone"
            value={form.telephone}
            onChange={(e) => setForm({ ...form, telephone: e.target.value })}
            required
          />
          <input
            style={styles.input}
            type="password"
            placeholder="Mot de passe"
            value={form.motDePasse}
            onChange={(e) => setForm({ ...form, motDePasse: e.target.value })}
            required
            minLength={6}
          />

          <fieldset style={styles.checkboxGroup}>
            <legend style={styles.legend}>Catégorie(s) (plusieurs possibles) :</legend>
            {categoriesDisponibles.map((cat) => (
              <label key={cat} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={form.categories.includes(cat)}
                  onChange={() => handleCheckboxChange(cat)}
                />{" "}
                {cat}
              </label>
            ))}
          </fieldset>

          <input
            style={styles.input}
            type="text"
            placeholder="Précisez votre service (ex: Coiffure)"
            value={form.sousService}
            onChange={(e) => setForm({ ...form, sousService: e.target.value })}
          />

          <label style={styles.label}>
            Expertise :
            <select
              style={styles.select}
              value={form.expertise}
              onChange={(e) => setForm({ ...form, expertise: e.target.value })}
              required
            >
              <option value="">-- Choisissez --</option>
              {niveauxExpertise.map((niv) => (
                <option key={niv} value={niv.toLowerCase()}>
                  {niv}
                </option>
              ))}
            </select>
          </label>

          <input
            style={styles.input}
            type="text"
            placeholder="Liens réseaux sociaux / site web"
            value={form.reseauxSociaux}
            onChange={(e) => setForm({ ...form, reseauxSociaux: e.target.value })}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Enregistrement..." : "Enregistrer"}
          </button>
        </form>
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
  checkboxGroup: {
    textAlign: "left",
    marginBottom: 15,
    color: "#555",
    fontWeight: "600",
  },
  legend: {
    marginBottom: 8,
  },
  checkboxLabel: {
    display: "block",
    marginBottom: 6,
    fontSize: 15,
  },
  label: {
    fontWeight: "600",
    color: "#333",
    display: "block",
    marginBottom: 10,
  },
  select: {
    marginLeft: 10,
    padding: 8,
    fontSize: 16,
    borderRadius: 8,
    border: "1px solid #ccc",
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
};
