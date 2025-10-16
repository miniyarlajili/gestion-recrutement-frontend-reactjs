import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000"); // Change l'URL si besoin

const DashboardCandidat = () => {
  const [notification, setNotification] = useState(null);
  const [timeoutId, setTimeoutId] = useState(null); // Stocke l'ID du timeout

  useEffect(() => {
    const candidatId = localStorage.getItem("candidatId");

    if (candidatId) {
      socket.emit("joinCandidatRoom", candidatId);
    }

    const handleNotification = (data) => {
      console.log("📩 Notification reçue :", data);
      setNotification(data);

      // Nettoie l'ancien timeout s’il existe
      if (timeoutId) {
        clearTimeout(timeoutId);
      }

      // Nouveau timeout
      const newTimeoutId = setTimeout(() => {
        setNotification(null);
      }, 5000);

      setTimeoutId(newTimeoutId);
    };

    socket.on("entretienNotification", handleNotification);

    return () => {
      socket.off("entretienNotification", handleNotification);
      if (timeoutId) clearTimeout(timeoutId); // Nettoyage du timeout à la fin
    };
  }, [timeoutId]); // On dépend de timeoutId ici pour bien gérer les nettoyages

  return (
    <>
      {notification && (
        <div style={{
          position: 'fixed',
          top: 10,
          right: 10,
          backgroundColor: '#0d6efd',
          color: 'white',
          padding: 10,
          borderRadius: 8,
          zIndex: 1000
        }}>
          <h4>📢 Invitation à un entretien</h4>
          <p><strong>Jour :</strong> {notification.jour}</p>
          <p><strong>Date :</strong> {notification.date}</p>
          <p><strong>Heure :</strong> {notification.heure}</p>
          <p><strong>Lieu :</strong> {notification.lieu}</p>
        </div>
      )}
    </>
  );
};

export default DashboardCandidat;
