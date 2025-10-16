import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Box, Card, Typography, Grid, Paper } from '@mui/material';
import { AccountCircle } from '@mui/icons-material';
import { CandidateDashboard } from "./Dash";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const DashboardStatistique = () => {
  const [offres, setOffres] = useState([]);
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
      } catch (error) {
        console.error('Erreur lors de la récupération des données:', error);
      }
    };

    if (token) {
      fetchData();
    }
  }, [token]);

  const chartData = {
    labels: ['Offres'],
    datasets: [
      {
        label: 'Nombre d\'Offres',
        data: [offres.length],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      }
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f6f9' }}>
      <Box sx={{ width: 240 }}>
        <CandidateDashboard />
      </Box>

      <Box sx={{ flexGrow: 1, p: 4 }}>
        <Typography variant="h4" align="center" color="primary" mb={4}>
          Tableau de bord
        </Typography>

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
        </Grid>

        <Box sx={{ marginTop: 6, display: 'flex', justifyContent: 'center' }}>
          <Paper sx={{ padding: 4, boxShadow: 3, width: '100%', maxWidth: '1000px', borderRadius: 3 }}>
            <Bar
              data={chartData}
              options={chartOptions}
              height={400}
            />
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardStatistique;
