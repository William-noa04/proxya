import React, { useEffect, useState } from "react";
import { FiHome, FiInbox, FiCalendar, FiUser, FiBell } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { collection, onSnapshot, query, where, getDoc} from "firebase/firestore";
import { auth, db } from "../firebase";

const dummyStats = [
  { day: "Lun", tasks: 2 },
  { day: "Mar", tasks: 1 },
  { day: "Mer", tasks: 0 },
  { day: "Jeu", tasks: 3 },
  { day: "Ven", tasks: 2 },
  { day: "Sam", tasks: 1 },
  { day: "Dim", tasks: 0 },
];

export default function PrestataireHome() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [moyenne, setMoyenne] = useState(0);
  const [totalAvis, setTotalAvis] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const q = query(
      collection(db, "demandes"),
      where("prestataireId", "==", user.uid),
      where("statut", "==", "terminé"),
      where("note", ">=", 0)
    );

    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const avis = [];
      for (const doc of snapshot.docs) {
        const data = doc.data();
        const clientDoc = await getDoc(doc(db, "clients", data.clientId));
        const clientName = clientDoc.exists() ? `${clientDoc.data().prenom} ${clientDoc.data().nom}` : "Client";
        avis.push({
          ...data,
          clientName,
          commentaire: data.commentaire || "Aucun commentaire",
          note: data.note || 0,
        });
      }
      setNotifications(avis);
      const total = avis.length;
      const moyenneNote = total > 0 ? avis.reduce((sum, a) => sum + a.note, 0) / total : 0;
      setMoyenne(moyenneNote);
      setTotalAvis(total);
      setLoading(false);
    }, (error) => {
      console.error("Erreur récupération évaluations :", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <p style={styles.loadingText}>Chargement...</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.topHeader}>
          <img src="/logo.png" alt="Logo" style={styles.logo} />
          <h2 style={styles.title}>PROXYA</h2>
          <div style={styles.topIcons}>
            <div style={styles.iconWrapper}>
              <FiBell style={styles.icon} />
              {notifications.length > 0 && (
                <span style={styles.badge}>{notifications.length}</span>
              )}
            </div>
          </div>
        </div>
        <div style={styles.welcome}>Bienvenue sur votre tableau de bord</div>
      </header>

      <div style={styles.statsBox}>
        <p style={styles.statsText}>
          ⭐ Moyenne des avis : {moyenne.toFixed(1)} / 5
        </p>
        <p style={styles.statsSubText}>{totalAvis} avis reçus</p>
      </div>

      <div style={styles.graphContainer}>
        <h3 style={styles.sectionTitle}>Évolution Hebdomadaire</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={dummyStats}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="tasks" stroke="#8DC63F" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={styles.notificationsContainer}>
        <h3 style={styles.sectionTitle}>Derniers avis</h3>
        {notifications.length === 0 ? (
          <p style={styles.emptyText}>Aucun avis reçu pour le moment.</p>
        ) : (
          notifications.slice(0, 5).map((n, index) => (
            <div key={index} style={styles.notifCard}>
              <div style={styles.notifContent}>
                <p style={styles.notifText}>
                  <strong>{n.clientName}</strong>: "{n.commentaire}"
                </p>
                <p style={styles.notifRating}>⭐ {n.note} / 5</p>
              </div>
            </div>
          ))
        )}
      </div>

      <nav style={styles.bottomNav}>
        <button
          style={styles.navBtn}
          onClick={() => navigate("/prestataire/home")}
          aria-label="Accueil"
        >
          <FiHome style={styles.navIcon} />
          <span style={styles.navText}>Accueil</span>
        </button>
        <button
          style={styles.navBtn}
          onClick={() => navigate("/prestataire/demandes")}
          aria-label="Demandes"
        >
          <FiInbox style={styles.navIcon} />
          <span style={styles.navText}>Demandes</span>
        </button>
        <button
          style={styles.navBtn}
          onClick={() => navigate("/prestataire/agenda")}
          aria-label="Agenda"
        >
          <FiCalendar style={styles.navIcon} />
          <span style={styles.navText}>Agenda</span>
        </button>
        <button
          style={styles.navBtn}
          onClick={() => navigate("/prestataire/profil")}
          aria-label="Profil"
        >
          <FiUser style={styles.navIcon} />
          <span style={styles.navText}>Profil</span>
        </button>
      </nav>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: 480,
    margin: "0 auto",
    padding: "20px",
    backgroundColor: "#FFF5E1",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#222",
    minHeight: "100vh",
  },
  header: {
    marginBottom: 20,
  },
  topHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  logo: {
    width: 40,
    height: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#8DC63F",
  },
  topIcons: {
    display: "flex",
    alignItems: "center",
  },
  iconWrapper: {
    position: "relative",
  },
  icon: {
    fontSize: 24,
    color: "#8DC63F",
    cursor: "pointer",
  },
  badge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#FF5A5F",
    color: "#fff",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: 12,
    fontWeight: "bold",
  },
  welcome: {
    fontSize: 18,
    color: "#333",
    textAlign: "center",
    marginBottom: 20,
  },
  statsBox: {
    backgroundColor: "#FFF5E1",
    borderRadius: 20,
    padding: 15,
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    marginBottom: 20,
    textAlign: "center",
  },
  statsText: {
    margin: 0,
    fontWeight: "bold",
    fontSize: 16,
    color: "#8DC63F",
  },
  statsSubText: {
    margin: 0,
    color: "#555",
    fontSize: 14,
  },
  graphContainer: {
    backgroundColor: "#FFF5E1",
    borderRadius: 20,
    padding: 15,
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#8DC63F",
    marginBottom: 10,
    textAlign: "center",
  },
  notificationsContainer: {
    backgroundColor: "#FFF5E1",
    borderRadius: 20,
    padding: 15,
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },
  notifCard: {
    backgroundColor: "#FFF5E1",
    borderRadius: 15,
    padding: 10,
    marginBottom: 10,
    border: "1.5px solid #C7EA46",
  },
  notifContent: {
    display: "flex",
    flexDirection: "column",
    gap: 5,
  },
  notifText: {
    margin: 0,
    fontSize: 15,
    color: "#333",
  },
  notifRating: {
    margin: 0,
    fontSize: 14,
    color: "#FFD700",
  },
  emptyText: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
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
  navIcon: {
    fontSize: 24,
  },
  navText: {
    marginTop: 4,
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
};