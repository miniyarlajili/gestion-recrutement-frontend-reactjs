import React from 'react';
import { AppBar, Toolbar, Button, Container, Box, Grid, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Navbar */}
      <AppBar position="static" sx={{ backgroundColor: 'white' }}>
        <Toolbar>
          {/* Tu peux aussi ajouter un logo ou un titre ici si besoin */}
          <Button sx={{ color: '#007BFF', ml: 'auto' }} component={Link} to="/register">
            SignUp
          </Button>
          <Button sx={{ color: '#007BFF' }} component={Link} to="/login">
            SignIn
          </Button>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          backgroundImage: 'url(/7566.jpg)', // Image de fond
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '90vh',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          p: 3,
          position: 'relative',
        }}
      >
        {/* Overlay Transparent */}
        <Box
          sx={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            top: 0,
            left: 0,
            background: 'linear-gradient(to right, rgba(74, 144, 226, 0.5), rgba(53, 122, 189, 0.5))', // Dégradé transparent
            opacity: 0.4, // Ajuste la transparence si nécessaire
            zIndex: 1,
          }}
        />
        <Container sx={{ position: 'relative', zIndex: 2, p: 4 }}>
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Trouvez Votre Stage de Rêve
          </Typography>
          <Typography variant="h5" component="p" gutterBottom>
            StageConnect facilite le recrutement de stages pour étudiants et entreprises.
          </Typography>
        </Container>
      </Box>

      {/* About Section */}
      <Container sx={{ py: 8 }}>
        <Typography variant="h4" component="h2" align="center" gutterBottom>
          À propos de StageConnect
        </Typography>
        <Grid container spacing={6} sx={{ mt: 4 }}>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                width: '100%',
                height: '400px',
                overflow: 'hidden',
                borderRadius: 4,
                boxShadow: 4,
              }}
            >
              <Box
                component="img"
                src="/5164520.jpg"
                alt="Plateforme StageConnect"
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              sx={{
                backgroundColor: 'rgba(240, 245, 255, 0.8)',
                height: '400px',
                p: 4,
                borderRadius: 4,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                boxShadow: 4,
              }}
            >
              <Typography variant="h4" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                StageConnect, bien plus qu'une plateforme
              </Typography>
              <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.8, mb: 2 }}>
                La solution innovante pour connecter les talents émergents avec les entreprises leaders.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
                Nous révolutionnons le recrutement de stages avec des outils modernes et une approche humaine.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Services Section */}
      <Container sx={{ py: 10 }}>
        <Typography variant="h4" component="h2" align="center" gutterBottom>
          Nos Services
        </Typography>
        <Grid container spacing={6} sx={{ mt: 6 }}>
          {[
            { src: '/image.png', title: 'Recrutement Facile', desc: 'Publiez vos offres et recevez des candidatures facilement.' },
            { src: '/images.png', title: 'Gestion des Candidats', desc: 'Suivez les candidatures et trouvez les meilleurs talents.' },
            { src: '/imagess.png', title: 'Communication Rapide', desc: 'Discutez en temps réel avec vos candidats.' },
          ].map((service, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Box
                sx={{
                  p: 4,
                  backgroundColor: 'white',
                  borderRadius: 5,
                  boxShadow: 6,
                  textAlign: 'center',
                  height: 500,
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: 10,
                  },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Box
                  component="img"
                  src={service.src}
                  alt={service.title}
                  sx={{
                    width: '200px',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '16px',
                    mb: 3,
                  }}
                />
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  {service.title}
                </Typography>
                <Typography sx={{ color: 'text.secondary', fontSize: '1rem' }}>
                  {service.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Footer */}
      <Box sx={{ bgcolor: 'white', color: 'black', py: 2, mt: 10, textAlign: 'center' }}>
        <Typography variant="body2">
          © 2025 StageConnect - Tous droits réservés
        </Typography>
      </Box>
    </div>
  );
};

export default Home;
