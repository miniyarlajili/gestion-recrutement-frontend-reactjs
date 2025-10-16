import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Box, Card, Typography, Grid, Paper } from '@mui/material';
import { AccountCircle, Favorite, Assignment } from '@mui/icons-material';
import { Sidebar } from './sideBar';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const DashboardStat = () => {
  const [offres, setOffres] = useState([]);
  const [reponses, setReponses] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      window.location.href = '/login';
    }
  }, [token]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const offresResponse = await fetch('http://localhost:5000/api/offres', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        const offresData = await offresResponse.json();
        setOffres(offresData.offres || []);

        const reponsesResponse = await fetch('http://localhost:5000/api/offres/recruteur/candidatures', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        const reponsesData = await reponsesResponse.json();
        setReponses(reponsesData || []);

        const favorisResponse = await fetch('http://localhost:5000/api/mes-favoris', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        const favorisData = await favorisResponse.json();
        setFavoris(favorisData.favoris || []);
      } catch (error) {
        console.error('Erreur lors de la récupération des données:', error);
      }
    };

    if (token) {
      fetchData();
    }
  }, [token]);

  const chartData = {
    labels: ['Offres', 'Réponses', 'Favoris'],
    datasets: [
      {
        label: 'Offres',
        data: [offres.length, 0, 0],
        fill: false,
        borderColor: 'rgba(75, 192, 192, 1)',
        tension: 0.4,
      },
      {
        label: 'Réponses',
        data: [0, reponses.length, 0],
        fill: false,
        borderColor: 'rgba(255, 99, 132, 1)',
        tension: 0.4,
      },
      {
        label: 'Favoris',
        data: [0, 0, favoris.length],
        fill: false,
        borderColor: 'rgba(54, 162, 235, 1)',
        tension: 0.4,
      },
    ],
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f6f9' }}>
      <Box sx={{ width: 240 }}>
        <Sidebar />
      </Box>

      <Box sx={{ flexGrow: 1, p: 4 }}>
        {/* Titre du Dashboard */}
        <Typography variant="h4" align="center" color="primary" mb={4}>
          Tableau de bord
        </Typography>

        {/* Statistiques (Cards) */}
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ padding: 3, boxShadow: 3, backgroundColor: '#e3f2fd', height: '100%', borderRadius: 3 }}>
              <Box display="flex" alignItems="center" gap={2}>
                <AccountCircle sx={{ fontSize: 50, color: 'rgba(75, 192, 192, 1)' }} />
                <Box>
                  <Typography variant="h6" color="textSecondary">
                    Nombre d'Offres
                  </Typography>
                  <Typography variant="h5" color="primary">
                    {offres.length}
                  </Typography>
                </Box>
              </Box>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ padding: 3, boxShadow: 3, backgroundColor: '#fce4ec', height: '100%', borderRadius: 3 }}>
              <Box display="flex" alignItems="center" gap={2}>
                <Assignment sx={{ fontSize: 50, color: 'rgba(255, 99, 132, 1)' }} />
                <Box>
                  <Typography variant="h6" color="textSecondary">
                    Nombre de Réponses
                  </Typography>
                  <Typography variant="h5" color="primary">
                    {reponses.length}
                  </Typography>
                </Box>
              </Box>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ padding: 3, boxShadow: 3, backgroundColor: '#e1f5fe', height: '100%', borderRadius: 3 }}>
              <Box display="flex" alignItems="center" gap={2}>
                <Favorite sx={{ fontSize: 50, color: 'rgba(54, 162, 235, 1)' }} />
                <Box>
                  <Typography variant="h6" color="textSecondary">
                    Nombre de Favoris
                  </Typography>
                  <Typography variant="h5" color="primary">
                    {favoris.length}
                  </Typography>
                </Box>
              </Box>
            </Card>
          </Grid>
        </Grid>

        {/* Graphique */}
        <Box sx={{ marginTop: 6, display: 'flex', justifyContent: 'center' }}>
          <Paper sx={{ padding: 4, boxShadow: 3, width: '100%', maxWidth: '1400px', borderRadius: 3 }}>
            <Line 
              data={chartData} 
              options={{ 
                responsive: true, 
                maintainAspectRatio: false 
              }} 
              height={400} 
            />
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardStat;
