import React, { useState } from 'react';
import axios from 'axios';
import {
  Box,
  Container,
  Paper,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Alert,
  CircularProgress,
  Typography,
  useTheme
} from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from './sideBar'; // Assurez-vous d'importer votre composant Sidebar.

axios.defaults.baseURL = 'http://localhost:5000';
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const CandidatsDashboard = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ competence: '', specialite: '', niveauEtude: '' });
  const [candidats, setCandidats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = e => setFilters({ ...filters, [e.target.name]: e.target.value });

  const handleSearch = async () => {
    const active = Object.fromEntries(
      Object.entries(filters)
        .filter(([, v]) => v.trim() !== '')
        .map(([k, v]) => [k, v.trim()])
    );
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(`/api/recherche/search?${new URLSearchParams(active)}`);
      const filteredCandidats = data.candidats.filter(c => c.userId !== null); // Filtre les candidats sans userId
      setCandidats(filteredCandidats);
    } catch (err) {
      console.error(err);
      setError('Une erreur est survenue lors de la recherche.');
      setCandidats([]);
    } finally {
      setLoading(false);
    }
  };

  const handleProfilClick = id => {
    navigate(`/profil/${id}`);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <Box sx={{ width: 240 }}>
        <Sidebar />
      </Box>

      <Box component="main" sx={{ flexGrow: 1, pt: 2, pl: 3 }}>
        {/* Content */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
          <Container maxWidth="lg">
            {/* Paper for Search Filters */}
            <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2 }}>
              <Grid container spacing={3} alignItems="center">
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Compétence"
                    name="competence"
                    fullWidth
                    value={filters.competence}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Spécialité"
                    name="specialite"
                    fullWidth
                    value={filters.specialite}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Niveau d’étude"
                    name="niveauEtude"
                    fullWidth
                    value={filters.niveauEtude}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} textAlign="right">
                  <Button
                    variant="contained"
                    startIcon={<SearchIcon />}
                    onClick={handleSearch}
                    disabled={loading}
                    sx={{
                      borderRadius: 2,
                      px: 4,
                      py: 1.5,
                      boxShadow: theme.shadows[2]
                    }}
                  >
                    {loading ? <CircularProgress size={20} color="inherit" /> : 'Rechercher'}
                  </Button>
                </Grid>
              </Grid>
            </Paper>

            {/* Error Alert */}
            {error && <Alert severity="error" sx={{ mb: 4 }}>{error}</Alert>}

            {/* Candidats Cards */}
            {(!loading && candidats.length === 0) ? (
              <Typography variant="h6" align="center">Aucun candidat trouvé.</Typography>
            ) : (
              <Grid container spacing={4}>
                {candidats.map(c => (
                  <Grid item xs={12} sm={6} md={4} key={c._id}>
                    <Card
                      elevation={4}
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        borderRadius: 2,
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: theme.shadows[6]
                        }
                      }}
                    >
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" gutterBottom>
                          {c.userId ? `${c.userId.nom} ${c.userId.prenom}` : 'Nom non disponible'}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {c.userId ? c.userId.email : 'Email non disponible'}
                        </Typography>
                        <Box sx={{ mt: 2 }}>
                          <Typography variant="body2">
                            <strong>Compétences :</strong> {c.competences.join(', ')}
                          </Typography>
                          <Typography variant="body2">
                            <strong>Spécialités :</strong> {c.specialites.join(', ')}
                          </Typography>
                          <Typography variant="body2">
                            <strong>Niveau :</strong> {c.niveauEtude}
                          </Typography>
                        </Box>
                      </CardContent>
                      <Box sx={{ textAlign: 'center', pb: 2 }}>
                        <Button
                          variant="outlined"
                          onClick={() => handleProfilClick(c._id)}
                        >
                          Profil
                        </Button>
                      </Box>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Container>
        </Box>
      </Box>
    </Box>
  );
};

export default CandidatsDashboard;
