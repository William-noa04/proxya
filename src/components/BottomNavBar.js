// src/components/BottomNavBar.js
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiHome, FiUser, FiCalendar, FiList } from "react-icons/fi";

const BottomNavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItem = (icon, label, path) => (
    <div
      style={{
        flex: 1,
        textAlign: "center",
        color: location.pathname === path ? "#8DC63F" : "#666",
        cursor: "pointer",
      }}
      onClick={() => navigate(path)}
    >
      {icon}
      <div style={{ fontSize: 12 }}>{label}</div>
    </div>
  );

  return (
    <div style={styles.navBar}>
      {navItem(<FiHome size={22} />, "Accueil", "/prestataire/home")}
      {navItem(<FiList size={22} />, "Demandes", "/prestataire/demandes")}
      {navItem(<FiCalendar size={22} />, "Agenda", "/prestataire/agenda")}
      {navItem(<FiUser size={22} />, "Profil", "/prestataire/profil")}
    </div>
  );
};

const styles = {
  navBar: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: "#fff",
    borderTop: "1px solid #ccc",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
    zIndex: 1000,
  },
};

export default BottomNavBar;
