import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { Card, CardContent, Typography, Button, Grid, CircularProgress, Box, Alert, Drawer, List, ListItem, ListItemText, Divider } from '@mui/material';
import { CandidateDashboard } from "./Dash";  // Assurez-vous que ce composant existe

// Fonction pour récupérer le token depuis le localStorage
const getToken = () => {
  const token = localStorage.getItem("token");
  console.log("Token récupéré : ", token); // Vérification du token dans le localStorage
  return token;
};

// Fonction pour récupérer l'ID du candidat depuis le token
const getCandidateIdFromToken = () => {
    const token = getToken();
  
    if (!token) {
      console.error("Token manquant");
      return null;
    }
  
    try {
      const decoded = jwtDecode(token);  // Décoder le token
      const currentTime = Date.now() / 1000;
      if (decoded.exp < currentTime) {
        console.error("Token expiré");
        return null;
      }
      console.log("ID du candidat extrait du token:", decoded.sub); // Log de l'ID extrait
      return decoded.sub;
    } catch (error) {
      console.error("Erreur lors du décodage du token :", error);
      return null;
    }
  };
  
const Candidatures = () => {
  const [candidatures, setCandidatures] = useState([]);
  const [error, setError] = useState(null);
  const [candidateId, setCandidateId] = useState(null);
  const [loading, setLoading] = useState(true);  // Pour afficher un loader pendant la récupération

  // Fonction pour récupérer les candidatures
  const fetchCandidatures = async () => {
    const token = getToken();  // Récupérer le token depuis le localStorage
  
    if (!token) {
      setError('Vous devez être connecté pour voir vos candidatures.');
      setLoading(false);
      return;
    }
  
    try {
      const response = await axios.get('http://localhost:5000/api/offres/reponses', {
        headers: {
          Authorization: `Bearer ${token}`, // Vérifier ici que le token est bien "Bearer <token>"
        },
      });
  
      setCandidatures(response.data.candidatures);
      setError(null);
    } catch (err) {
      console.error('Erreur dans la requête:', err.response?.data || err.message);
      if (err.response && err.response.data) {
        setError(err.response.data.message || 'Erreur lors de la récupération des candidatures.');
      } else {
        setError('Erreur lors de la récupération des candidatures.');
      }
    } finally {
      setLoading(false);
    }
  };
  
  
  // Appeler la fonction fetchCandidatures au premier rendu
  useEffect(() => {
    const id = getCandidateIdFromToken();
    setCandidateId(id);  // Enregistrer l'ID du candidat dans l'état
    fetchCandidatures();  // Appeler la fonction de récupération des candidatures
  }, []);  // L'array vide garantit que l'effet s'exécute uniquement au premier rendu

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Sidebar avec Drawer */}
      <Drawer
        sx={{
          width: 240,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 240,
            boxSizing: 'border-box',
          },
        }}
        variant="permanent"
        anchor="left"
      >
        <List>
          <ListItem button>
            <ListItemText primary="Dashboard" />
          </ListItem>
          <Divider />
          <ListItem button>
            <ListItemText primary="Candidatures" />
          </ListItem>
        </List>
      </Drawer>

      {/* Section principale */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: 'background.default',
          padding: 3,
        }}
      >
        <CandidateDashboard />
        <Typography variant="h4" gutterBottom>
          Mes Candidatures
        </Typography>

        {/* Affichage des erreurs */}
        {error && <Alert severity="error">{error}</Alert>}

        {/* Affichage des candidatures */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', padding: 2 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {candidatures.length === 0 ? (
              <Grid item xs={12}>
                <Typography variant="h6">Vous n'avez pas encore postulé à des offres.</Typography>
              </Grid>
            ) : (
              candidatures.map((candidature) => (
                <Grid item xs={12} sm={6} md={4} key={candidature._id}>
                  <Card sx={{ maxWidth: 345, boxShadow: 3 }}>
                    <CardContent>
                      <Typography variant="h5" component="div" gutterBottom>
                        {candidature.offerId.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Quiz : </strong>{candidature.quizId.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Score : </strong>{candidature.score}
                      </Typography>
                      {candidature.mistakes.length > 0 && (
                        <Box sx={{ marginTop: 2 }}>
                          <Typography variant="body2" color="error">
                            <strong>Erreurs :</strong>
                          </Typography>
                          {candidature.mistakes.map((mistake, index) => (
                            <Typography key={index} variant="body2" color="text.secondary">
                              <strong>Question :</strong> {mistake.question}<br />
                              <strong>Réponse correcte :</strong> {mistake.correctAnswer}<br />
                              <strong>Votre réponse :</strong> {mistake.selectedAnswer}
                            </Typography>
                          ))}
                        </Box>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              ))
            )}
          </Grid>
        )}
      </Box>
    </Box>
  );
};

export default Candidatures;
