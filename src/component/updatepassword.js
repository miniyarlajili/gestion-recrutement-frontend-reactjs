import React, { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Typography, Container, Alert } from '@mui/material';

const PasswordUpdateForm = () => {
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success'); // Type de message (succès ou erreur)

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put('http://localhost:5000/api/auth/update-password', {
        email,
        currentPassword,
        newPassword,
      });

      setMessageType('success');
      setMessage(response.data.message);  // Afficher le message de succès
    } catch (error) {
      setMessageType('error');
      if (error.response) {
        // Erreur spécifique renvoyée par le serveur
        setMessage(error.response.data.message);
      } else {
        // Erreur générale
        setMessage('Erreur lors de la mise à jour du mot de passe');
      }
    }
  };

  return (
    <Container maxWidth="xs" style={{ marginTop: '50px' }}>
      <Typography variant="h5" gutterBottom align="center">
        Mettre à jour le mot de passe
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          label="Email"
          variant="outlined"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <TextField
          label="Mot de passe actuel"
          variant="outlined"
          type="password"
          fullWidth
          margin="normal"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          required
        />
        <TextField
          label="Nouveau mot de passe"
          variant="outlined"
          type="password"
          fullWidth
          margin="normal"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />
        
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          style={{ marginTop: '20px' }}
        >
          Mettre à jour
        </Button>
      </form>

      {message && (
        <Alert 
          severity={messageType} 
          style={{ marginTop: '20px' }}
        >
          {message}
        </Alert>
      )}
    </Container>
  );
};

export default PasswordUpdateForm;
