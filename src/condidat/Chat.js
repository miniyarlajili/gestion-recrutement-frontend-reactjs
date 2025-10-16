import React, { useState, useEffect } from "react";
import { TextField, Button, Box, Typography, List, ListItem, ListItemText, Paper } from "@mui/material";
import { io } from "socket.io-client";

// Connexion au serveur Socket.io (assurez-vous que le serveur est en cours d'exécution)
const socket = io("http://localhost:5000"); // Remplacez par l'URL de votre serveur

const Chat = ({ userId, recruteurId, offreId }) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  
  useEffect(() => {
    // Écoute des nouveaux messages envoyés par d'autres utilisateurs
    socket.on("nouveauMessage", (newMessage) => {
      // Mettre à jour la liste des messages avec le nouveau message reçu
      setMessages((prevMessages) => [...prevMessages, newMessage]);
    });

    // Clean-up lors du démontage du composant
    return () => {
      socket.off("nouveauMessage");
    };
  }, []);

  const handleSendMessage = () => {
    if (message.trim() !== "") {
      const messageData = {
        expéditeur: userId,
        destinataire: recruteurId,
        contenu: message,
        offreId: offreId,
      };

      // Envoyer le message au serveur via Socket.io
      socket.emit("envoyerMessage", messageData);

      // Réinitialiser le champ de message après l'envoi
      setMessage("");
    }
  };

  return (
    <Box sx={{ width: "100%", maxWidth: 600, margin: "auto", padding: 2 }}>
      <Typography variant="h5" gutterBottom>
        Messagerie
      </Typography>

      <Paper sx={{ maxHeight: 400, overflowY: "auto", padding: 2 }}>
        <List>
          {messages.map((msg, index) => (
            <ListItem key={index}>
              <ListItemText
                primary={msg.contenu}
                secondary={`De: ${msg.expéditeur} | À: ${msg.destinataire} | Date: ${new Date(msg.datePublication).toLocaleString()}`}
              />
            </ListItem>
          ))}
        </List>
      </Paper>

      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: 2 }}>
        <TextField
          label="Votre message"
          variant="outlined"
          fullWidth
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          sx={{ marginRight: 1 }}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handleSendMessage}
          sx={{ alignSelf: "center" }}
        >
          Envoyer
        </Button>
      </Box>
    </Box>
  );
};

export default Chat;
