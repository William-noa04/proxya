import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const slides = [
  { id: 1, image: "/images/image1.jpg", text: "Beauté & Esthétique" },
  { id: 2, image: "/images/image2.jpg", text: "Alimentation" },
  { id: 3, image: "/images/image3.jpg", text: "Éducation" },
  { id: 4, image: "/images/image4.jpg", text: "Événementiel" },
  { id: 5, image: "/images/image5.jpg", text: "Maintenance" },
];

export default function Welcome() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSplash, setShowSplash] = useState(true);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallButton, setShowInstallButton] = useState(false);
  const navigate = useNavigate();

  // Gérer l'écran de démarrage
  useEffect(() => {
    const splashTimer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(splashTimer);
  }, []);

  // Gérer le carrousel après la fin de l'écran de démarrage
  useEffect(() => {
    if (!showSplash) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [showSplash]);

  // Gérer l'événement beforeinstallprompt pour l'installation PWA
  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault(); // Empêche l'invite par défaut du navigateur
      setDeferredPrompt(e); // Sauvegarde l'événement pour un usage ultérieur
      setShowInstallButton(true); // Affiche le bouton d'installation
    };

    const handleAppInstalled = () => {
      setShowInstallButton(false); // Masque le bouton après l'installation
      setDeferredPrompt(null); // Réinitialise l'événement
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  // Fonction pour déclencher l'invite d'installation
  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt(); // Affiche l'invite d'installation
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        console.log("Utilisateur a accepté l'installation de la PWA");
      } else {
        console.log("Utilisateur a refusé l'installation de la PWA");
      }
      setDeferredPrompt(null); // Réinitialise après utilisation
      setShowInstallButton(false); // Masque le bouton
    }
  };

  // Afficher l'écran de démarrage
  if (showSplash) {
    return (
      <div style={styles.splashScreen}>
        <div style={{ textAlign: "center" }}>
          <img
            src="/logo.png"
            alt="Proxya Logo"
            style={styles.splashLogo}
            className="splash-logo"
          />
          <h1 style={styles.splashTitle}>PROXYA</h1>
        </div>
      </div>
    );
  }

  // Contenu principal
  return (
    <div style={styles.container}>
      <img src="/logo.png" alt="Proxya Logo" style={styles.logo} />
      <p style={styles.introText}>
        Trouvez facilement un prestataire dans votre domaine
      </p>
      <div style={styles.carousel}>
        <img
          src={slides[currentIndex].image}
          alt={slides[currentIndex].text}
          style={styles.image}
        />
        <h2 style={styles.text}>{slides[currentIndex].text}</h2>
      </div>
      {currentIndex === slides.length - 1 && (
        <div style={styles.buttonContainer}>
          {showInstallButton && (
            <button style={styles.installButton} onClick={handleInstallClick}>
              Installer l'application
            </button>
          )}
          <button style={styles.button} onClick={() => navigate("/role")}>
            Commencer
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#FFF5E1",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 40,
    textAlign: "center",
  },
  logo: {
    width: 120,
    height: "auto",
    marginBottom: 10,
  },
  introText: {
    fontSize: 16,
    color: "#444",
    marginBottom: 30,
    fontStyle: "italic",
  },
  carousel: {
    maxWidth: 500,
    width: "90%",
  },
  image: {
    width: "100%",
    height: "auto",
    borderRadius: 20,
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  text: {
    marginTop: 20,
    fontSize: 22,
    color: "#333",
    fontWeight: "bold",
  },
  buttonContainer: {
    marginTop: 40,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  button: {
    backgroundColor: "#C7EA46",
    color: "#000",
    border: "none",
    padding: "15px 40px",
    fontSize: 18,
    fontWeight: "bold",
    borderRadius: 30,
    cursor: "pointer",
    boxShadow: "0 3px 6px rgba(0,0,0,0.2)",
  },
  installButton: {
    backgroundColor: "#8DC63F",
    color: "#FFF",
    border: "none",
    padding: "15px 40px",
    fontSize: 18,
    fontWeight: "bold",
    borderRadius: 30,
    cursor: "pointer",
    boxShadow: "0 3px 6px rgba(0,0,0,0.2)",
  },
  splashScreen: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#FFF5E1",
  },
  splashLogo: {
    width: 150,
    height: "auto",
    animation: "pulse 1.5s ease-in-out infinite",
  },
  splashTitle: {
    fontSize: 28,
    color: "#8DC63F",
    marginTop: 10,
    fontWeight: "bold",
  },
};

// Ajouter les keyframes CSS pour l'animation de l'écran de démarrage
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
  @keyframes pulse {
    0% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.2); opacity: 0.8; }
    100% { transform: scale(1); opacity: 1; }
  }
  .splash-logo {
    animation: pulse 1.5s ease-in-out infinite;
  }
`;
document.head.appendChild(styleSheet);