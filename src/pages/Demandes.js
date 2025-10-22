import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from "react-router-dom";

export default function Demandes() {
  const [user, loadingAuth] = useAuthState(auth);
  const [demandes, setDemandes] = useState([]);
  const [loadingDemandes, setLoadingDemandes] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDemandes = async () => {
      if (!user) return;

      // Récupérer les catégories du prestataire connecté
      const prestataireQuery = query(
        collection(db, "prestataires"),
        where("email", "==", user.email)
      );
      const prestataireSnap = await getDocs(prestataireQuery);
      if (prestataireSnap.empty) {
        setDemandes([]);
        setLoadingDemandes(false);
        return;
      }

      const prestataireData = prestataireSnap.docs[0].data();
      const categoriesPrestataire = prestataireData.categories || [];

      if (categoriesPrestataire.length === 0) {
        setDemandes([]);
        setLoadingDemandes(false);
        return;
      }

      // Récupérer les demandes correspondant aux catégories du prestataire
      const demandesQuery = query(
        collection(db, "demandes"),
        where("categorie", "in", categoriesPrestataire),
        orderBy("createdAt", "desc")
      );
      const demandesSnap = await getDocs(demandesQuery);

      const fetchedDemandes = demandesSnap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setDemandes(fetchedDemandes);
      setLoadingDemandes(false);
    };

    fetchDemandes();
  }, [user]);

  if (loadingAuth || loadingDemandes) return <p>Chargement des demandes...</p>;
  if (!user) return <p>Vous devez être connecté.</p>;
  if (demandes.length === 0) return <p>Aucune demande pour vos catégories.</p>;

  return (
    <div style={styles.container}>
      <h2>Demandes correspondant à vos catégories</h2>
      {demandes.map((d) => (
        <div
          key={d.id}
          style={styles.demandCard}
          onClick={() => navigate(`/prestataire/demande/${d.id}`)}
        >
          <p><b>Client :</b> {d.clientEmail}</p>
          <p><b>Catégorie :</b> {d.categorie}</p>
          <p><b>Problème :</b> {d.probleme}</p>
          <p><b>Période :</b> {d.periode}</p>
          <p><b>Budget :</b> {d.budget.toLocaleString("fr-FR")} F CFA</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 480,
    margin: "20px auto",
    padding: 20,
    backgroundColor: "#FFF5E1",
    borderRadius: 20,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#222",
  },
  demandCard: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 15,
    borderRadius: 15,
    boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
    cursor: "pointer",
    transition: "transform 0.2s ease-in-out",
  },
};
