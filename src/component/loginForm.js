import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Typography, Container, Paper, Box, IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/auth/login", formData);
      console.log(response.data); // Vérifiez la réponse
  
      // Sauvegarder le token dans le localStorage
      const token = response.data.token;
      localStorage.setItem("token", token);  // Sauvegarde du token
  
      const userRole = response.data.user?.role;
      console.log("Rôle de l'utilisateur:", userRole);  // Debug
  
      if (userRole === "recruteur") {
        navigate("/stat");  // Redirection si recruteur
      } else if (userRole === "candidat") {
        navigate("/dashboard");  // Redirection si candidat
      } else {
        alert("Rôle inconnu");
      }
    } catch (error) {
      console.error("Erreur de connexion :", error);
      alert("Identifiants incorrects");
    }
  };
  
  return (
    <Container maxWidth="xs">
      <Paper elevation={6} sx={{ padding: 4, mt: 8, borderRadius: 3, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Connexion
        </Typography>
        <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
          Connectez-vous à votre compte
        </Typography>
        
        <form onSubmit={handleSubmit}>
          <TextField
            label="Email"
            name="email"
            type="email"
            fullWidth
            margin="normal"
            value={formData.email}
            onChange={handleChange}
            required
            variant="outlined"
          />

          <TextField
            label="Mot de passe"
            name="password"
            type={showPassword ? 'text' : 'password'}
            fullWidth
            margin="normal"
            value={formData.password}
            onChange={handleChange}
            required
            variant="outlined"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              )
            }}
          />

          <Box display="flex" justifyContent="space-between" sx={{ mt: 1, mb: 2 }}>
            <Typography variant="body2" color="primary" sx={{ cursor: 'pointer' }}>
              Mot de passe oublié ?
            </Typography>
          </Box>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2, py: 1.5, fontSize: '1rem', borderRadius: 2 }}
          >
            Se connecter
          </Button>
        </form>

        <Typography variant="body2" sx={{ mt: 2 }}>
          Vous n'avez pas de compte ?
          <Typography component="span" color="primary" sx={{ cursor: 'pointer', ml: 1 }}  onClick={() => navigate('/register')}>
            Inscrivez-vous
          </Typography>
        </Typography>
      </Paper>
    </Container>
  );
};

export default Login;
