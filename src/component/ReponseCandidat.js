import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Avatar,
  CircularProgress,
  Chip,
  IconButton,
  Tooltip,
  Modal,
  TextField,
  Button,
  Typography,
  Divider,
  Toolbar
} from "@mui/material";
import { blue, grey, red, amber } from "@mui/material/colors";
import { Favorite } from "@mui/icons-material";
import { FaUser, FaEnvelope, FaClipboardList } from "react-icons/fa";
import { Sidebar } from "./sideBar";

axios.defaults.baseURL = 'http://localhost:5000';
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const drawerWidth = 240;

const ReponseCandidat = () => {
  const [reponses, setReponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [selectedReponse, setSelectedReponse] = useState(null);
  const [selectedCandidat, setSelectedCandidat] = useState(null);
  const [formData, setFormData] = useState({
    jour: '',
    date: '',
    heure: '',
    lieu: '',
  });

  const fetchReponses = useCallback(async () => {
    try {
      const res = await axios.get('/api/offres/recruteur/candidatures');
      const sortedReponses = res.data.sort((a, b) => b.score - a.score);
      setReponses(sortedReponses);
    } catch (err) {
      setError("Erreur lors de la récupération des candidatures.");
      console.error("Erreur :", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReponses();
  }, [fetchReponses]);

  const handleFavori = async () => {
    const { jour, date, heure, lieu } = formData;
    
    // Vérification si tous les champs sont remplis
    if (!jour || !date || !heure || !lieu) {
      alert("Veuillez remplir tous les champs du formulaire");
      return;
    }

    // Vérification si selectedReponse et selectedCandidat sont valides
    if (!selectedReponse || !selectedReponse._id || !selectedCandidat || !selectedCandidat._id) {
      alert("Données manquantes pour la planification de l'entretien.");
      return;
    }

    try {
      const response = await axios.post(
        `/api/favori/${selectedReponse._id}/${selectedCandidat._id}`,
        { jour, date, heure, lieu }
      );
      if (response.status === 200) {
        alert("Entretien planifié avec succès !");
        handleModalClose();
      }
    } catch (error) {
      console.error("Erreur lors de l'ajout du favori:", error);
      alert("Une erreur est survenue lors de la planification de l'entretien");
    }
  };

  const handleModalOpen = (reponse) => {
    // Vérification si les données de la réponse et du candidat sont valides
    if (!reponse || !reponse.candidatId) {
      alert("Données de la réponse ou du candidat manquantes");
      return;
    }
    setSelectedReponse(reponse);
    setSelectedCandidat(reponse.candidatId);
    setOpenModal(true);
  };

  const handleModalClose = () => {
    setOpenModal(false);
    setFormData({ jour: '', date: '', heure: '', lieu: '' });
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Sidebar */}
      <Box sx={{ width: drawerWidth, flexShrink: 0 }}>
        <Sidebar />
      </Box>

      {/* Contenu principal */}
      <Box component="main" sx={{ 
        flexGrow: 1, 
        p: 3,
        bgcolor: '#f0f2f5',
        minHeight: '100vh'
      }}>
        {/* Important pour laisser l'espace pour la top bar */}
        <Toolbar />

        <Typography
          variant="h4"
          sx={{ 
            fontWeight: 'bold', 
            color: blue[800], 
            mb: 4,
            textAlign: 'center'
          }}
        >
          📋 Candidatures Reçues
        </Typography>

        <Divider sx={{ mb: 4 }} />

        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
            <CircularProgress color="primary" />
          </Box>
        ) : error ? (
          <Typography align="center" color={red[500]} variant="h6">
            {error}
          </Typography>
        ) : reponses.length === 0 ? (
          <Typography align="center" color={grey[700]} variant="h6">
            Aucune candidature pour vos offres.
          </Typography>
        ) : (
          <Grid container spacing={3}>
            {reponses.map((reponse, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: 3,
                    p: 2,
                    bgcolor: "white",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: 6,
                    },
                  }}
                >
                  <Tooltip title="Planifier entretien">
                    <IconButton
                      sx={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        color: red[500],
                        "&:hover": { bgcolor: red[50] },
                      }}
                      onClick={() => handleModalOpen(reponse)}
                    >
                      <Favorite />
                    </IconButton>
                  </Tooltip>

                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" fontWeight="bold" color={blue[700]} gutterBottom>
                      {reponse.offerId?.title}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" mb={2}>
                      <FaClipboardList style={{ marginRight: 6, color: amber[700] }} />
                      {reponse.offerId?.description}
                    </Typography>

                    <Box display="flex" alignItems="center" mb={1}>
                      <Avatar sx={{ bgcolor: blue[300], width: 32, height: 32, mr: 1 }}>
                        <FaUser />
                      </Avatar>
                      <Typography variant="body2">
                        {reponse.candidatId?.userId?.nom} {reponse.candidatId?.userId?.prenom}
                      </Typography>
                    </Box>

                    <Box display="flex" alignItems="center" mb={1}>
                      <Avatar sx={{ bgcolor: amber[500], width: 32, height: 32, mr: 1 }}>
                        <FaEnvelope />
                      </Avatar>
                      <Typography variant="body2">{reponse.candidatId?.userId?.email}</Typography>
                    </Box>

                    <Box display="flex" alignItems="center" mb={2}>
                      <Avatar sx={{ bgcolor: blue[200], width: 32, height: 32, mr: 1 }}>
                        🎓
                      </Avatar>
                      <Typography variant="body2">
                        {reponse.candidatId?.userId?.formation}
                      </Typography>
                    </Box>

                    <Chip label={`Score: ${reponse.score}`} color="primary" size="small" />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Modal */}
        <Modal open={openModal} onClose={handleModalClose}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              bgcolor: "white",
              borderRadius: 3,
              boxShadow: 24,
              p: 4,
              width: { xs: "90%", sm: 400 },
            }}
          >
            <Typography variant="h6" mb={3}>
              Planifier entretien avec {selectedCandidat?.userId?.nom} {selectedCandidat?.userId?.prenom}
            </Typography>

            <Box display="flex" flexDirection="column" gap={2}>
              <TextField
                name="jour"
                label="Jour"
                value={formData.jour}
                onChange={handleFormChange}
                fullWidth
              />
              <TextField
                name="date"
                label="Date"
                type="date"
                value={formData.date}
                onChange={handleFormChange}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                name="heure"
                label="Heure"
                type="time"
                value={formData.heure}
                onChange={handleFormChange}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                name="lieu"
                label="Lieu"
                value={formData.lieu}
                onChange={handleFormChange}
                fullWidth
              />
            </Box>

            <Box display="flex" justifyContent="flex-end" mt={3}>
              <Button onClick={handleModalClose} color="error" sx={{ mr: 2 }}>
                Annuler
              </Button>
              <Button onClick={handleFavori} color="primary" variant="contained">
                Planifier
              </Button>
            </Box>
          </Box>
        </Modal>
      </Box>
    </Box>
  );
};

export default ReponseCandidat;
