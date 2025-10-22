import React, { useEffect, useState, useRef } from "react";
import { auth, db, storage } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { collection, query, where, getDocs, updateDoc, doc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function PrestataireProfil() {
  const [user, loadingAuth] = useAuthState(auth);
  const [profile, setProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [photoURL, setPhotoURL] = useState(null);
  const fileInputRef = useRef(null); // Référence pour l'input file

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;

      try {
        const q = query(collection(db, "prestataires"), where("email", "==", user.email));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const docSnap = querySnapshot.docs[0];
          setProfile({ id: docSnap.id, ...docSnap.data() });
          setPhotoURL(docSnap.data().photoURL || null);
        } else {
          console.log("Profil non trouvé.");
        }
      } catch (error) {
        console.error("Erreur récupération profil :", error);
      }

      setLoadingProfile(false);
    };

    fetchProfile();
  }, [user]);

  const handlePhotoChange = async (e) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    setUploading(true);

    try {
      const photoRef = ref(storage, `prestataires/${profile.id}/profile.jpg`);
      await uploadBytes(photoRef, file);
      const url = await getDownloadURL(photoRef);
      const docRef = doc(db, "prestataires", profile.id);
      await updateDoc(docRef, { photoURL: url });
      setPhotoURL(url); // Met à jour l'affichage immédiatement
    } catch (error) {
      console.error("Erreur upload photo :", error);
      alert("Erreur lors de l'upload de la photo.");
    } finally {
      setUploading(false);
    }
  };

  const handlePhotoClick = () => {
    if (!uploading && fileInputRef.current) {
      fileInputRef.current.click(); // Ouvre l'explorateur de fichiers
    }
  };

  const handleLogout = () => {
    signOut(auth);
  };

  if (loadingAuth || loadingProfile) {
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

  if (!profile) {
    return (
      <div style={styles.loadingContainer}>
        <p style={styles.loadingText}>Profil introuvable.</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2 style={styles.title}>Mon Profil</h2>
      </header>

      <div style={styles.profileCard}>
        <div style={styles.photoContainer} onClick={handlePhotoClick}>
          {photoURL ? (
            <image src={photoURL} alt="Photo Profil" style={styles.photo} />
          ) : (
            <div style={styles.noPhoto}>
              {uploading ? "Chargement..." : "+ Photo"}
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handlePhotoChange}
            style={styles.fileInput}
            disabled={uploading}
            title="Changer la photo de profil"
          />
        </div>

        <div style={styles.infoContainer}>
          <div style={styles.infoGrid}>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Nom</span>
              <span style={styles.infoValue}>{profile.nom}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Prénom</span>
              <span style={styles.infoValue}>{profile.prenom}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Âge</span>
              <span style={styles.infoValue}>{profile.age}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Adresse</span>
              <span style={styles.infoValue}>{profile.adresse}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Email</span>
              <span style={styles.infoValue}>{profile.email}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Téléphone</span>
              <span style={styles.infoValue}>{profile.telephone}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Catégories</span>
              <span style={styles.infoValue}>{profile.categories?.join(", ") || "Non spécifié"}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Sous-service</span>
              <span style={styles.infoValue}>{profile.sousService || "Non spécifié"}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Expertise</span>
              <span style={styles.infoValue}>{profile.expertise || "Non spécifié"}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Réseaux sociaux</span>
              <span style={styles.infoValue}>{profile.reseauxSociaux || "Non renseigné"}</span>
            </div>
          </div>
        </div>
      </div>

      <button style={styles.logoutBtn} onClick={handleLogout} disabled={uploading}>
        Se déconnecter
      </button>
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
  profileCard: {
    backgroundColor: "#FFF5E1",
    borderRadius: 20,
    padding: 20,
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    marginBottom: 20,
  },
  photoContainer: {
    position: "relative",
    width: 120,
    height: 120,
    margin: "0 auto 20px",
    borderRadius: "50%",
    overflow: "hidden",
    backgroundColor: "#C7EA46",
    cursor: "pointer",
    border: "3px solid #8DC63F",
    boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
  },
  photo: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "50%",
  },
  noPhoto: {
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: 18,
    fontWeight: "bold",
    color: "#555",
  },
  fileInput: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    opacity: 0,
    cursor: "pointer",
  },
  infoContainer: {
    padding: "0 10px",
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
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
  logoutBtn: {
    width: "100%",
    padding: "12px 0",
    backgroundColor: "#FF5A5F",
    color: "#fff",
    border: "none",
    borderRadius: 30,
    fontSize: 16,
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(255,90,95,0.4)",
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
};