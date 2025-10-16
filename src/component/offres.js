import React, { useState, useEffect } from "react";
import { Box, Toolbar, Typography, Button, Grid, Modal, TextField, Card, CardContent, CardActions } from "@mui/material";
import { Add, Edit, Delete } from "@mui/icons-material";
import axios from "axios";
import { Sidebar } from './sideBar'; // Ton composant sidebar
import AjouterQuiz from "../component/Quiz";
import { PlusCircle } from 'lucide-react';

axios.defaults.baseURL = "http://localhost:5000";
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

const drawerWidth = 240; // largeur de la sidebar

const OffreCard = ({ offre, onEdit, onDelete }) => {
  const [showAjouterQuiz, setShowAjouterQuiz] = useState(false);
  const toggleQuiz = () => setShowAjouterQuiz(!showAjouterQuiz);

  return (
    <Card sx={{ boxShadow: 3 }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" fontWeight="bold">{offre.title}</Typography>
          <PlusCircle size={24} className="text-blue-600 cursor-pointer hover:scale-110 transition-transform" onClick={toggleQuiz} />
        </Box>
        <Typography variant="body2">{offre.description}</Typography>
        <Typography variant="body2">Domaine: {offre.domain}</Typography>
        <Typography variant="body2">Durée: {offre.duration}</Typography>
        <Typography variant="body2">Niveau: {offre.level}</Typography>
        <Typography variant="body2">Lieu: {offre.location}</Typography>
      </CardContent>
      <CardActions>
        <Button startIcon={<Edit />} onClick={() => onEdit(offre)}>Modifier</Button>
        <Button startIcon={<Delete />} color="error" onClick={() => onDelete(offre._id)}>Supprimer</Button>
      </CardActions>
      {showAjouterQuiz && <AjouterQuiz offerId={offre._id} />}
    </Card>
  );
};

const OffresPage = () => {
  const [offres, setOffres] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "", description: "", domain: "", duration: "", level: "", location: "", idToEdit: null,
  });

  useEffect(() => { fetchOffres(); }, []);

  const fetchOffres = async () => {
    try {
      const response = await axios.get("/api/offres");
      setOffres(response.data.offres);
    } catch (error) {
      console.error(error);
      if (error.response?.status === 401) localStorage.removeItem("token");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { idToEdit, ...offerData } = formData;
    try {
      const url = idToEdit ? `/api/offres/${idToEdit}` : "/api/offres/add";
      const method = idToEdit ? "put" : "post";
      await axios[method](url, offerData);
      setOpenModal(false);
      setFormData({ title: "", description: "", domain: "", duration: "", level: "", location: "", idToEdit: null });
      fetchOffres();
      alert(`Offre ${idToEdit ? "modifiée" : "ajoutée"} avec succès !`);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/offres/${id}`);
      fetchOffres();
      alert("Offre supprimée avec succès !");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleEdit = (offre) => {
    setFormData({ ...offre, idToEdit: offre._id });
    setOpenModal(true);
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Sidebar */}
      <Box sx={{ width: drawerWidth, flexShrink: 0 }}>
        <Sidebar />
      </Box>

      {/* Contenu principal */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {/* Important pour laisser l'espace pour la top bar si tu en as une */}
        <Toolbar />

        <Typography variant="h4" gutterBottom>Gestion des Offres</Typography>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenModal(true)}
          sx={{ backgroundColor: "#2196f3", color: "#fff", mb: 3, "&:hover": { backgroundColor: "#1976d2" } }}
        >
          Ajouter une offre
        </Button>

        <Grid container spacing={3}>
          {offres.map((offre) => (
            <Grid item xs={12} sm={6} md={4} key={offre._id}>
              <OffreCard offre={offre} onEdit={handleEdit} onDelete={handleDelete} />
            </Grid>
          ))}
        </Grid>

        {/* Modal d'ajout ou modification */}
        <Modal open={openModal} onClose={() => setOpenModal(false)}>
          <Box sx={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)', width: 400,
            bgcolor: 'background.paper', boxShadow: 24,
            p: 4, borderRadius: 2
          }}>
            <Typography variant="h6" mb={2}>{formData.idToEdit ? "Modifier l'offre" : "Ajouter une offre"}</Typography>
            <form onSubmit={handleSubmit}>
              {["title", "description", "domain", "duration", "level", "location"].map((field) => (
                <TextField
                  key={field}
                  label={field.charAt(0).toUpperCase() + field.slice(1)}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  fullWidth
                  required
                  sx={{ mb: 2 }}
                />
              ))}
              <Button type="submit" variant="contained" fullWidth>
                {formData.idToEdit ? "Modifier" : "Ajouter"}
              </Button>
            </form>
          </Box>
        </Modal>
      </Box>
    </Box>
  );
};

export default OffresPage;
