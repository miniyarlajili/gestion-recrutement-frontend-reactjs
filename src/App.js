import React from "react";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import Offres from "./component/offres";
import RegisterForm from "./component/RegisterForms";

import Offre from "./condidat/offre";
import MessagingComponent from "./component/MessagingComponent"; // Assurez-vous d'importer le composant de messagerie

import LoginForm from "./component/loginForm";

import CandidatsSearch from "./component/CandidatsSearch";
import ProfilCandidat from "./component/ProfilCandidat";

import AjouterQuiz from "./component/Quiz";
// import UpdateRoleForm from "./component/updateProfil";
import OfferDetails from "./condidat/OffreDetails";

import ReponseCandidat from "./component/ReponseCandidat";


import DashboardCandidat from "./condidat/notification"

import Candidatures from "./condidat/Candidature"

import EntretienInterface from "./component/Entretien";
import PasswordUpdateForm from "./component/updatepassword"
// App.js
import Favoris from "./component/Favoris" 
import HomePage from "./component/HomePage" 
import { Sidebar } from "./component/sideBar";
import StatistiquesDashboard from "./component/statt";
import {CandidateDashboard} from "./condidat/Dash";
 // Pas besoin d'accolades, c'est un export par défaut
import DashboardStatistique from "./condidat/statistique"
// Assure-toi que le chemin est correct




const AppContent = () => {
  const location = useLocation();

  // Masquer la Navbar sur les pages /register et /offers
  const hideNavbar = location.pathname === "/register" || location.pathname === "/offers";

  return (
    <>
      {/* {!hideNavbar && <Navbar />} */}
      <Routes>
        {/* <Route path="/" element={<h1>Accueil</h1>} /> */}
        <Route path="offres" element={<Offres />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/offre" element={<Offre />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/detail" element={<OfferDetails />} />
        

        {/* Routes pour les interfaces de chat */}
        <Route path="/chat/recruteur" element={<MessagingComponent userType="recruteur" userId="recruteurId" receiverId="candidatId" />} />
        <Route path="/chat/candidat" element={<MessagingComponent userType="candidat" userId="candidatId" receiverId="recruteurId" />} />
        <Route path="/offers/:id" element={<OfferDetails />} />
        <Route path="/condidatsearch" element={<CandidatsSearch />} />
        <Route path="/profil/:id"  element={<ProfilCandidat/>} />
        <Route path="/add-quiz/:offerId" element={<AjouterQuiz />} />
        <Route path="/reponse" element={<ReponseCandidat />} />
        {/* <Route path="/" element={<DashboardAdmin />} /> */}
        <Route path="/entretien" element={<EntretienInterface />} />
        <Route path="/favori" element={<Favoris />} />
        <Route path="home" element={<HomePage />} />
        <Route path="/side" element={<Sidebar />} />
        <Route path="/stat" element={<StatistiquesDashboard />} />
        <Route path="/dashb" element={<CandidateDashboard/>} />
        <Route path="/dashboard" element={<DashboardStatistique/>} />
        <Route path="/Update" element={<PasswordUpdateForm/>} />
        { <Route path="/candidature" element={<Candidatures/>} /> }
        
    
      </Routes>
    </>
  );
};

const App = () => {
  return (
    
    <Router>
      <AppContent />
      <div className="App">
     
      <DashboardCandidat />
    </div>
    </Router>
  );
};

export default App;
