import React, { useState } from "react";
import {
  FiSearch,
  FiHome,
  FiList,
  FiUser,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";

const categories = [
  { id: 1, name: "Beauté/Esthétique", icon: "💇‍♀️", image: "/images/image1.jpg" },
  { id: 2, name: "Alimentation", icon: "🍽️", image: "/images/image2.jpg" },
  { id: 3, name: "Éducation", icon: "📚", image: "/images/image3.jpg" },
  { id: 4, name: "Événementiel", icon: "🎉", image: "/images/image4.jpg" },
  { id: 5, name: "Maintenance", icon: "🔧", image: "/images/image5.jpg" },
];

export default function ClientServiceRequest() {
  const navigate = useNavigate();
  const [user] = useAuthState(auth);

  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [problem, setProblem] = useState("");
  const [period, setPeriod] = useState("");
  const [budget, setBudget] = useState("");
  const [loading, setLoading] = useState(false);

  const handleValidate = async () => {
    if (!user) {
      alert("Vous devez être connecté pour faire une demande.");
      return;
    }
    if (!selectedCategory) {
      alert("Veuillez choisir une catégorie.");
      return;
    }
    if (!problem || !period || !budget) {
      alert("Veuillez remplir tous les champs.");
      return;
    }
    setLoading(true);
    try {
      await addDoc(collection(db, "demandes"), {
        clientId: user.uid,
        clientEmail: user.email,
        categorie: selectedCategory.name,
        probleme: problem,
        periode: period,
        budget: Number(budget),
        createdAt: serverTimestamp(),
      });
      alert("Votre demande a été enregistrée !");
      setSelectedCategory(null);
      setProblem("");
      setPeriod("");
      setBudget("");
    } catch (error) {
      console.error("Erreur enregistrement demande :", error);
      alert("Erreur lors de l'enregistrement. Réessayez.");
    }
    setLoading(false);
  };

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <>
      <div style={styles.page}>
        {/* Header sans Profil */}
        <header style={styles.header}>
        <div style={styles.topHeader}>
        <img src="/logo.png" alt="Logo" style={styles.logo} />
        <h2 style={styles.title}>PROXYA</h2>
      </div>
         
        </header>

        {/* Search */}
        <div style={styles.searchWrapper}>
          <input
            type="search"
            placeholder="Rechercher un service..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={styles.searchInput}
            aria-label="Recherche de catégorie"
          />
        </div>




        {/* Categories */}
        {!selectedCategory && (
          <>
            <h2 style={styles.title}>Choisissez une catégorie</h2>
            <div style={styles.categories}>
              {filteredCategories.length > 0 ? (
                filteredCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setSelectedCategory(cat);
                    }}
                    style={styles.categoryBtn}
                    aria-label={`Choisir ${cat.name}`}
                  >
                    <img src={cat.image} alt={cat.name} style={styles.catImage} />
                    <div style={styles.catName}>
                      {cat.icon} {cat.name}
                    </div>
                  </button>
                ))
              ) : (
                <p style={styles.noResult}>Aucune catégorie ne correspond.</p>
              )}
            </div>
          </>
        )}

        {/* Form */}
        {selectedCategory && (
          <div style={styles.formContainer}>
            <h2 style={styles.title}>Votre demande: {selectedCategory.name}</h2>

            <label style={styles.label}>
              Problème / Service demandé :
              <textarea
                style={styles.textarea}
                placeholder="Décrivez brièvement votre besoin"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                required
              />
            </label>

            <label style={styles.label}>
              Période :
              <input
                type="date"
                style={styles.input}
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                required
              />
            </label>

            <label style={styles.label}>
              Budget (en F CFA) :
              <input
                type="number"
                style={styles.input}
                min="0"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                required
              />
            </label>

            <button
              onClick={handleValidate}
              style={styles.validateBtn}
              disabled={loading}
            >
              {loading ? "Enregistrement..." : "Valider"}
            </button>

            <button
              onClick={() => {
                setSelectedCategory(null);
                setProblem("");
                setPeriod("");
                setBudget("");
              }}
              style={styles.backBtn}
              disabled={loading}
            >
              Choisir une autre catégorie
            </button>
          </div>
        )}
      </div>

      {/* Bottom Navbar */}
      <nav style={styles.bottomNav} aria-label="Navigation principale">
        <button
          style={styles.navBtn}
          onClick={() => navigate("/client/home")}
          aria-label="Accueil"
          title="Accueil"
        >
          <FiHome size={24} />
          <span style={styles.navText}>Accueil</span>
        </button>

        <button
          style={styles.navBtn}
          onClick={() => navigate("/client/historiques")}
          aria-label="Historiques"
          title="Historiques"
        >
          <FiList size={24} />
          <span style={styles.navText}>Historiques</span>
        </button>

        <button
          style={styles.navBtn}
          onClick={() => navigate("/client/recherche")}
          aria-label="Recherche"
          title="Recherche"
        >
          <FiSearch size={24} />
          <span style={styles.navText}>Recherche</span>
        </button>

        <button
          style={styles.navBtn}
          onClick={() => navigate("/client/profil")}
          aria-label="Profil"
          title="Profil"
        >
          <FiUser size={24} />
          <span style={styles.navText}>Profil</span>
        </button>
      </nav>
    </>
  );
}

const styles = {
  page: {
    maxWidth: 480,
    margin: "0 auto",
    paddingBottom: 80, // espace pour navbar
    paddingTop: 20,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#222",
    backgroundColor: "#FFF5E1",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
 logo: {
    width: 40,
    height: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#8DC63F",
    margin: 0,
  },
  iconGroup: {
    display: "flex",
    gap: 16,
  },
  iconBtn: {
    fontSize: 24,
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#555",
    transition: "color 0.3s",
  },
  searchWrapper: {
    marginBottom: 20,
    textAlign: "right",
  },
  searchInput: {
    padding: "8px 16px",
    borderRadius: 20,
    border: "2px solid #8DC63F",
    width: 220,
    fontSize: 16,
  },
   sectionTitle: {
    fontSize: 16,
    marginBottom: 10,
    color: "#666",
  },
  categories: {
    display: "flex",
    gap: 18,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  categoryBtn: {
    width: 130,
    border: "1.5px solid #C7EA46",
    borderRadius: 20,
    background: "#FFF5E1",
    cursor: "pointer",
    padding: 12,
    boxShadow: "0 3px 6px rgba(199,234,70,0.3)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    transition: "transform 0.2s",
  },
  catImage: {
    width: 90,
    height: 90,
    borderRadius: 15,
    objectFit: "cover",
    marginBottom: 10,
  },
  catName: {
    fontWeight: "600",
    fontSize: 15,
    textAlign: "center",
  },
  noResult: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 18,
    color: "#666",
  },
  formContainer: {
    background: "#FFF5E1",
    borderRadius: 20,
    padding: 20,
    boxShadow: "0 5px 12px rgba(141,198,63,0.25)",
  },
  label: {
    display: "block",
    marginBottom: 16,
    fontWeight: "600",
    fontSize: 15,
  },
  textarea: {
    width: "100%",
    minHeight: 80,
    marginTop: 6,
    borderRadius: 12,
    border: "1.5px solid #bbb",
    padding: 12,
    fontSize: 15,
    resize: "vertical",
  },
  input: {
    width: "100%",
    marginTop: 6,
    padding: 10,
    fontSize: 15,
    borderRadius: 12,
    border: "1.5px solid #bbb",
  },
  validateBtn: {
    width: "100%",
    backgroundColor: "#8DC63F",
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
    padding: "12px 0",
    borderRadius: 30,
    border: "none",
    cursor: "pointer",
    marginTop: 10,
    boxShadow: "0 5px 15px rgba(141,198,63,0.6)",
    transition: "background-color 0.3s",
  },
  backBtn: {
    marginTop: 15,
    width: "100%",
    padding: "12px 0",
    fontWeight: "600",
    borderRadius: 30,
    border: "2px solid #8DC63F",
    backgroundColor: "#FFF5E1",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },

  bottomNav: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: "#8DC63F",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    boxShadow: "0 -2px 10px rgba(0,0,0,0.1)",
    zIndex: 100,
  },
  navBtn: {
    background: "none",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontSize: 12,
    fontWeight: "600",
  },
  navText: {
    marginTop: 4,
  },
};
