import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { jsPDF } from "jspdf";

export default function DetailDemande() {
  const { id } = useParams();
  const [demande, setDemande] = useState(null);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    const fetchDemande = async () => {
      try {
        const docRef = doc(db, "demandes", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setDemande({ id: docSnap.id, ...docSnap.data() });
        }
      } catch (err) {
        console.error("Erreur lors du chargement de la demande :", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDemande();
  }, [id]);

  const handleTerminer = async () => {
    await updateDoc(doc(db, "demandes", id), { statut: "terminé" });
    setDemande((prev) => ({ ...prev, statut: "terminé" }));
    alert("Service marqué comme terminé !");
  };

  const handleCall = () => {
    if (demande?.telephone) {
      window.open(`tel:${demande.telephone}`);
    } else {
      alert("Numéro non disponible");
    }
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent("Bonjour, je suis le prestataire pour votre demande sur Proxya.");
    window.open(`https://wa.me/237${demande.telephone}?text=${msg}`, "_blank");
  };

  const handleGenerateFacture = () => {
  const doc = new jsPDF();

  // Couleurs
  const vertCitron = "#8DC63F";
  const grisFoncé = "#333";

  // En-tête
  doc.setFillColor(141, 198, 63); // vert citron
  doc.rect(0, 0, 210, 30, "F"); // bande verte en haut

  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.text("PROXYA - FACTURE", 105, 20, null, null, "center");

  // Informations Client
  doc.setTextColor(grisFoncé);
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.setFillColor(255, 245, 225); // beige clair

  doc.rect(15, 40, 180, 45, "F");
  doc.text(`Client : ${demande.clientEmail}`, 20, 50);
  doc.text(`Téléphone : ${demande.telephone}`, 20, 58);
  doc.text(`Catégorie : ${demande.categorie}`, 20, 66);
  doc.text(`Service : ${demande.probleme}`, 20, 74);

  // Détails facture
  doc.setFontSize(14);
  doc.setTextColor(vertCitron);
  doc.setFont("helvetica", "bold");
  doc.text("Détails de la Prestation", 20, 95);

  doc.setFontSize(12);
  doc.setTextColor(grisFoncé);
  doc.setFont("helvetica", "normal");

  doc.text(`Date : ${demande.periode}`, 20, 105);
  doc.text(`Montant : ${demande.budget.toLocaleString("fr-FR")} F CFA`, 20, 113);

  // Pied de page
  doc.setTextColor("#888");
  doc.setFontSize(10);
  doc.text("Merci pour votre confiance. Contactez-nous sur www.proxya.app", 105, 280, null, null, "center");

  // Sauvegarde
  doc.save(`facture_${demande.id}.pdf`);
  alert("Facture générée avec style !");
};
  const handleSendFactureOnWhatsApp = () => {
    const message = `Bonjour, voici votre facture pour la demande "${demande.probleme}" sur Proxya.\nMontant : ${demande.budget.toLocaleString("fr-FR")} F CFA.\nMerci pour votre confiance !`;

    window.open(`https://wa.me/237${demande.telephone}?text=${encodeURIComponent(message)}`, "_blank");
  };

  if (loading) return <p>Chargement...</p>;
  if (!demande) return <p>Demande introuvable.</p>;

  const { clientEmail, telephone, probleme, categorie, periode, budget, statut } = demande;

  return (
    <div style={styles.container}>
      <h2>Détails de la demande</h2>
      <p><strong>Email :</strong> {clientEmail}</p>
      <p><strong>Téléphone :</strong> {telephone || "Non renseigné"}</p>
      <p><strong>Catégorie :</strong> {categorie}</p>
      <p><strong>Problème :</strong> {probleme}</p>
      <p><strong>Date :</strong> {periode}</p>
      <p><strong>Budget :</strong> {budget.toLocaleString("fr-FR")} F CFA</p>

      {statut === "terminé" ? (
        <>
          <p style={styles.terminatedText}>✅ Tâche terminée</p>
          <div style={styles.buttonGroup}>
            <button onClick={handleGenerateFacture} style={styles.factureBtn}>📄 Générer la facture PDF</button>
            <button onClick={handleSendFactureOnWhatsApp} style={styles.whatsappBtn}>📩 Envoyer la facture par WhatsApp</button>
          </div>
        </>
      ) : (
        <div style={styles.buttonGroup}>
          <button onClick={handleCall} style={styles.btn}>📞 Appeler le client</button>
          <button onClick={handleWhatsApp} style={styles.btn}>💬 WhatsApp</button>
          <button onClick={handleTerminer} style={styles.terminateBtn}>✅ Terminer le service</button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 480,
    margin: "20px auto",
    padding: 20,
    backgroundColor: "#FFF5E1",
    borderRadius: 16,
    fontFamily: "Segoe UI, sans-serif",
    color: "#222",
  },
  buttonGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    marginTop: 25,
  },
  btn: {
    padding: "12px 16px",
    fontSize: 16,
    backgroundColor: "#f2f2f2",
    border: "1px solid #ccc",
    borderRadius: 12,
    cursor: "pointer",
  },
  terminateBtn: {
    padding: "12px 16px",
    fontSize: 16,
    backgroundColor: "#8DC63F",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    cursor: "pointer",
    fontWeight: "bold",
  },
  factureBtn: {
    padding: "12px 16px",
    fontSize: 16,
    backgroundColor: "#C7EA46",
    color: "#000",
    border: "none",
    borderRadius: 12,
    cursor: "pointer",
    fontWeight: "bold",
  },
  whatsappBtn: {
    padding: "12px 16px",
    fontSize: 16,
    backgroundColor: "#25D366",
    color: "white",
    border: "none",
    borderRadius: 12,
    cursor: "pointer",
    fontWeight: "bold",
  },
  terminatedText: {
    marginTop: 20,
    fontWeight: "bold",
    color: "green",
    fontSize: 18,
    textAlign: "center",
  },
};
