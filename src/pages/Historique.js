import React, { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import { collection, query, where, getDocs, orderBy, updateDoc, doc } from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";

export default function Historiques() {
  const [user] = useAuthState(auth);
  const [demandes, setDemandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [evaluations, setEvaluations] = useState({});

  useEffect(() => {
    async function fetchHistoriques() {
      if (!user) return;

      const q = query(
        collection(db, "demandes"),
        where("clientId", "==", user.uid),
        orderBy("createdAt", "desc")
      );

      try {
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setDemandes(data);

        const initialEvals = {};
        data.forEach((d) => {
          initialEvals[d.id] = {
            note: d.note || 0,
            commentaire: d.commentaire || "",
          };
        });
        setEvaluations(initialEvals);
      } catch (error) {
        console.error("Erreur récupération demandes :", error);
      } finally {
        setLoading(false);
      }
    }

    fetchHistoriques();
  }, [user]);

  const handleRatingChange = (id, newNote) => {
    setEvaluations((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        note: newNote,
      },
    }));
  };

  const handleCommentChange = (id, newComment) => {
    setEvaluations((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        commentaire: newComment,
      },
    }));
  };

  const handleSendEvaluation = async (id) => {
    const evalData = evaluations[id];
    try {
      await updateDoc(doc(db, "demandes", id), {
        note: evalData.note,
        commentaire: evalData.commentaire,
      });
      alert("Évaluation enregistrée !");
    } catch (error) {
      console.error("Erreur enregistrement évaluation :", error);
      alert("Erreur lors de l'enregistrement de l'évaluation.");
    }
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <p style={styles.loadingText}>Chargement...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={styles.loadingContainer}>
        <p style={styles.loadingText}>Vous devez être connecté.</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2 style={styles.title}>Historique de vos demandes</h2>
      </header>

      {demandes.length === 0 ? (
        <div style={styles.emptyContainer}>
          <p style={styles.emptyText}>Aucune demande trouvée.</p>
        </div>
      ) : (
        demandes.map((d) => {
          const evalData = evaluations[d.id] || { note: 0, commentaire: "" };
          return (
            <div key={d.id} style={styles.card}>
              <div style={styles.infoGrid}>
                <div style={styles.infoItem}>
                  <span style={styles.infoLabel}>Catégorie</span>
                  <span style={styles.infoValue}>{d.categorie}</span>
                </div>
                <div style={styles.infoItem}>
                  <span style={styles.infoLabel}>Problème</span>
                  <span style={styles.infoValue}>{d.probleme}</span>
                </div>
                <div style={styles.infoItem}>
                  <span style={styles.infoLabel}>Période</span>
                  <span style={styles.infoValue}>{d.periode}</span>
                </div>
                <div style={styles.infoItem}>
                  <span style={styles.infoLabel}>Budget</span>
                  <span style={styles.infoValue}>
                    {d.budget?.toLocaleString("fr-FR")} F CFA
                  </span>
                </div>
              </div>
              {d.statut === "terminé" && (
                <p style={styles.done}>✅ Service terminé</p>
              )}

              {d.statut === "terminé" && (
                <div style={styles.ratingContainer}>
                  <p style={styles.ratingTitle}>Évaluez ce service :</p>
                  <div style={styles.stars}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        style={{
                          ...styles.star,
                          color: star <= evalData.note ? "#FFD700" : "#ccc",
                        }}
                        onClick={() => handleRatingChange(d.id, star)}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <textarea
                    placeholder="Laissez un commentaire..."
                    value={evalData.commentaire}
                    onChange={(e) => handleCommentChange(d.id, e.target.value)}
                    style={styles.textarea}
                  />
                  <button
                    onClick={() => handleSendEvaluation(d.id)}
                    style={styles.button}
                    disabled={evalData.note === 0}
                  >
                    Envoyer mon avis
                  </button>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 480,
    margin: "20px auto",
    padding: "20px",
    backgroundColor: "#FFF5E1",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#222",
    minHeight: "100vh",
  },
  header: {
    textAlign: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#8DC63F",
  },
  card: {
    backgroundColor: "#FFF5E1",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
    marginBottom: 15,
  },
  infoItem: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#8DC63F",
  },
  infoValue: {
    fontSize: 16,
    color: "#333",
  },
  done: {
    color: "#8DC63F",
    fontWeight: "bold",
    margin: "10px 0",
    textAlign: "center",
  },
  ratingContainer: {
    marginTop: 15,
    paddingTop: 15,
    borderTop: "1px solid #C7EA46",
  },
  ratingTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#8DC63F",
    marginBottom: 10,
  },
  stars: {
    display: "flex",
    justifyContent: "center",
    fontSize: 24,
    marginBottom: 10,
  },
  star: {
    cursor: "pointer",
    marginRight: 5,
  },
  textarea: {
    width: "100%",
    height: 70,
    padding: 10,
    borderRadius: 12,
    border: "1.5px solid #C7EA46",
    marginBottom: 10,
    fontFamily: "inherit",
    fontSize: 15,
    resize: "vertical",
  },
  button: {
    width: "100%",
    backgroundColor: "#8DC63F",
    color: "#fff",
    padding: "12px 0",
    borderRadius: 30,
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: 16,
    boxShadow: "0 4px 12px rgba(141,198,63,0.4)",
    transition: "background-color 0.3s",
  },
  loadingContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#FFF5E1",
  },
  loadingText: {
    fontSize: 18,
    color: "#333",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  emptyContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: "#333",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
};