// src/layouts/PrestataireLayout.js
import React from "react";
import BottomNavBar from "./components/BottomNavBar";


export default function PrestataireLayout({ children }) {
  return (
    <div style={{ paddingBottom: 70 }}>
      {children}
      <BottomNavBar />
    </div>
  );
}

