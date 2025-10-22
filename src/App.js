import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome";
import RoleSelection from "./pages/RoleSelection";
import PrestataireLogin from "./pages/PrestataireLogin";
import PrestataireRegister from "./pages/PrestataireRegister";
import ClientLogin from "./pages/ClientLogin";
import Home from "./pages/Home";
import Profil from "./pages/Profil";
import Demandes from "./pages/Demandes";
import Agenda from "./pages/Agenda";
import Historique from "./pages/Historique";
import PrestataireProfil from "./pages/PrestataireProfil";
import PrestataireNotification from "./pages/PrestataireNotification";
import PrestataireMessages from "./pages/PrestataireMessages";
import PrestataireHome from "./pages/PrestataireHome";
import ClientRegister from "./pages/ClientRegister";
import DetailDemande from "./pages/DetailDemande";
import LayoutPrestataire from "./LayoutPrestataire"; // import du layout
import RechercheCategorie from "./pages/RechercheCategorie"

function App() {
  return (
    <Router>
      <Routes>
        {/* Routes sans footer */}
        <Route path="/" element={<Welcome />} />
        <Route path="/role" element={<RoleSelection />} />
        <Route path="/prestataire/login" element={<PrestataireLogin />} />
        <Route path="/prestataire/register" element={<PrestataireRegister />} />
        <Route path="/client/recherche" element={<RechercheCategorie />} />
        <Route path="/client/login" element={<ClientLogin />} />
        <Route path="/client/register" element={<ClientRegister />} />
        <Route path="/client/home" element={<Home />} />
        <Route path="/client/profil" element={<Profil />} />
        <Route path="/client/historiques" element={<Historique />} />

        {/* Routes prestataire avec footer commun */}
        <Route
          path="/prestataire/home"
          element={
            <LayoutPrestataire>
              <PrestataireHome />
            </LayoutPrestataire>
          }
        />
        <Route
          path="/prestataire/profil"
          element={
            <LayoutPrestataire>
              <PrestataireProfil />
            </LayoutPrestataire>
          }
        />
        <Route
          path="/prestataire/demandes"
          element={
            <LayoutPrestataire>
              <Demandes />
            </LayoutPrestataire>
          }
        />
        <Route
          path="/prestataire/agenda"
          element={
            <LayoutPrestataire>
              <Agenda />
            </LayoutPrestataire>
          }
        />
        <Route
          path="/prestataire/messages"
          element={
            <LayoutPrestataire>
              <PrestataireMessages />
            </LayoutPrestataire>
          }
        />
        <Route
          path="/prestataire/notifications"
          element={
            <LayoutPrestataire>
              <PrestataireNotification />
            </LayoutPrestataire>
          }
        />
        <Route
          path="/prestataire/demande/:id"
          element={
            <LayoutPrestataire>
              <DetailDemande />
            </LayoutPrestataire>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
