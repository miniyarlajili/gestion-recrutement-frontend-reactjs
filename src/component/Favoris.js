import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
  CardActions,
  Alert,
  useTheme,
  Pagination,
} from "@mui/material";
import { Sidebar } from './sideBar'; // Assurez-vous d'importer votre composant Sidebar.
import { useNavigate } from "react-router-dom";

const Favoris = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [favoris, setFavoris] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1); // Nombre total de pages
  const [totalFavoris, setTotalFavoris] = useState(0); // Total des favoris disponibles pour calculer les pages

  const token = localStorage.getItem("token");
  const itemsPerPage = 6; // Nombre d'éléments par page

  const getFavoris = async (page) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/mes-favoris`, {
        params: {
          page: page, // envoyer le numéro de page dans la requête
          limit: itemsPerPage, // envoyer le nombre d'éléments par page
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFavoris(response.data.favoris);
      setTotalFavoris(response.data.total); // Mettre à jour le total des favoris
      setTotalPages(Math.ceil(response.data.total / itemsPerPage)); // Calculer le nombre total de pages
    } catch (err) {
      setError("Impossible de charger les favoris");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      getFavoris(currentPage); // Charger les favoris pour la page courante
    } else {
      setError("Veuillez vous connecter");
      setLoading(false);
    }
  }, [token, currentPage]);

  const handlePageChange = (event, value) => {
    setCurrentPage(value); // Mettre à jour la page actuelle et recharger les favoris
  };

  const handleAccepter = (favoriId) => {
    console.log(`Offre ${favoriId} acceptée`);
    // Logique pour accepter l'offre
  };

  const handleRefuser = (favoriId) => {
    console.log(`Offre ${favoriId} refusée`);
    // Logique pour refuser l'offre
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <Box sx={{ width: 240 }}>
        <Sidebar />
      </Box>

      <Box component="main" sx={{ flexGrow: 1, pt: 2, pl: 3 }}>
        <Container maxWidth="lg">
          {/* Error Alert */}
          {error && <Alert severity="error" sx={{ mb: 4 }}>{error}</Alert>}

          {/* Mes Favoris */}
          <Typography variant="h4" gutterBottom>
            Mes Favoris
          </Typography>

          {loading ? (
            <CircularProgress />
          ) : (
            <>
              <Grid container spacing={3}>
                {favoris.length === 0 ? (
                  <Typography variant="h6" align="center" sx={{ width: '100%' }}>
                    Aucun favori trouvé
                  </Typography>
                ) : (
                  favoris.map((favori) => (
                    <Grid item xs={12} sm={6} md={4} key={favori._id}>
                      <Card variant="outlined" sx={{ height: '100%' }}>
                        <CardContent>
                          <Typography variant="h6">
                            {favori.offreId && favori.offreId.titre ? favori.offreId.titre : 'Titre non disponible'}
                          </Typography>
                          <Typography variant="body2">
                            {favori.offreId && favori.offreId.description ? favori.offreId.description : 'Description non disponible'}
                          </Typography>
                          <Typography variant="body1">
                            Candidat: {favori.candidatId ? `${favori.candidatId.userId.nom} ${favori.candidatId.userId.prenom}` : 'Nom et prénom non disponibles'}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            Entretien: {favori.entretien ? `${favori.entretien.jour} ${favori.entretien.date}` : 'Date d’entretien non disponible'}
                          </Typography>
                        </CardContent>
                        <CardActions>
                          <Button size="small" color="primary" onClick={() => handleAccepter(favori._id)}>
                            Accepter
                          </Button>
                          <Button size="small" color="secondary" onClick={() => handleRefuser(favori._id)}>
                            Refuser
                          </Button>
                        </CardActions>
                      </Card>
                    </Grid>
                  ))
                )}
              </Grid>

              {/* Pagination */}
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={handlePageChange}
                  color="primary"
                />
              </Box>
            </>
          )}
        </Container>
      </Box>
    </Box>
  );
};

export default Favoris;
