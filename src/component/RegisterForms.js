import React, { useState } from 'react';
import {
  TextField, Button, Typography, Box, Container, Paper,
  MenuItem, Select, InputLabel, FormControl, Stepper, Step, StepLabel
} from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    tel: '',
    password: '',
    role: 'candidat',
    cv: null,
    competences: [],
    niveauEtude: '',
    experience: [{ entreprise: '', duree: '', dateDebut: '', dateFin: '' }],
    companyName: '',
    secteur: '',
    description: '',
    adresse: '',
    contactEmail: '',
    contactPhone: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, cv: e.target.files[0] });
  };

  const handleExperienceChange = (index, e) => {
    const updatedExperience = [...formData.experience];
    updatedExperience[index][e.target.name] = e.target.value;
    setFormData({ ...formData, experience: updatedExperience });
  };

  const handleAddExperience = () => {
    setFormData({
      ...formData,
      experience: [...formData.experience, { entreprise: '', duree: '', dateDebut: '', dateFin: '' }],
    });
  };

  const handleRemoveExperience = (index) => {
    const updatedExperience = formData.experience.filter((_, i) => i !== index);
    setFormData({ ...formData, experience: updatedExperience });
  };

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    for (const key in formData) {
      if (Array.isArray(formData[key])) {
        formDataToSend.append(key, JSON.stringify(formData[key]));
      } else {
        formDataToSend.append(key, formData[key]);
      }
    }

    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.status === 200) {
        console.log('Inscription réussie');
        navigate('/login');
      } else {
        console.error('Erreur lors de l\'inscription');
      }
    } catch (error) {
      console.error('Erreur lors de l\'inscription', error);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ padding: 3, mt: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>Inscription</Typography>
        <Stepper activeStep={activeStep} alternativeLabel>
          <Step><StepLabel>Informations personnelles</StepLabel></Step>
          <Step><StepLabel>Informations professionnelles</StepLabel></Step>
          <Step><StepLabel>Finalisation</StepLabel></Step>
        </Stepper>

        <form onSubmit={handleRegister}>
          {activeStep === 0 && (
            <>
              <TextField label="Nom" name="nom" fullWidth margin="normal" value={formData.nom} onChange={handleChange} required />
              <TextField label="Prénom" name="prenom" fullWidth margin="normal" value={formData.prenom} onChange={handleChange} required />
              <TextField label="Email" name="email" type="email" fullWidth margin="normal" value={formData.email} onChange={handleChange} required />
              <TextField label="Téléphone" name="tel" fullWidth margin="normal" value={formData.tel} onChange={handleChange} required />
              <TextField label="Mot de passe" name="password" type="password" fullWidth margin="normal" value={formData.password} onChange={handleChange} required />
              <FormControl fullWidth margin="normal">
                <InputLabel>Rôle</InputLabel>
                <Select name="role" value={formData.role} onChange={handleChange} required>
                  <MenuItem value="candidat">Candidat</MenuItem>
                  <MenuItem value="recruteur">Recruteur</MenuItem>
                </Select>
              </FormControl>
              <Button onClick={handleNext} variant="contained" fullWidth sx={{ mt: 2 }}>Suivant</Button>
            </>
          )}

          {activeStep === 1 && (
            <>
              {formData.role === 'candidat' && (
                <>
                  <TextField label="Niveau d'étude" name="niveauEtude" fullWidth margin="normal" value={formData.niveauEtude} onChange={handleChange} required />
                  <TextField
                    label="Compétences (séparées par des virgules)"
                    name="competences"
                    fullWidth
                    margin="normal"
                    value={formData.competences.join(', ')}
                    onChange={(e) => handleChange({ target: { name: 'competences', value: e.target.value.split(', ') } })}
                    required
                  />
                  <input type="file" accept=".pdf" onChange={handleFileChange} required />

                  <Typography variant="h6" sx={{ mt: 3 }}>Expériences professionnelles</Typography>
                  {formData.experience.map((exp, index) => (
                    <Box key={index} sx={{ mb: 2, p: 2, border: '1px solid #ccc', borderRadius: '8px' }}>
                      <TextField label="Entreprise" name="entreprise" fullWidth margin="normal" value={exp.entreprise} onChange={(e) => handleExperienceChange(index, e)} required />
                      <TextField label="Durée" name="duree" fullWidth margin="normal" value={exp.duree} onChange={(e) => handleExperienceChange(index, e)} required />
                      <TextField label="Date de début" name="dateDebut" type="date" fullWidth margin="normal" value={exp.dateDebut} onChange={(e) => handleExperienceChange(index, e)} required />
                      <TextField label="Date de fin" name="dateFin" type="date" fullWidth margin="normal" value={exp.dateFin} onChange={(e) => handleExperienceChange(index, e)} />
                      <Button onClick={() => handleRemoveExperience(index)} variant="outlined" color="error" sx={{ mt: 1 }}>Supprimer</Button>
                    </Box>
                  ))}
                  <Button onClick={handleAddExperience} variant="outlined" fullWidth sx={{ mt: 2 }}>Ajouter une expérience</Button>
                </>
              )}

              {formData.role === 'recruteur' && (
                <>
                  <TextField label="Nom de l'entreprise" name="companyName" fullWidth margin="normal" value={formData.companyName} onChange={handleChange} required />
                  <TextField label="Secteur d'activité" name="secteur" fullWidth margin="normal" value={formData.secteur} onChange={handleChange} required />
                  <TextField label="Description de l'entreprise" name="description" fullWidth margin="normal" value={formData.description} onChange={handleChange} required />
                  <TextField label="Adresse" name="adresse" fullWidth margin="normal" value={formData.adresse} onChange={handleChange} required />
                  <TextField label="Email de contact" name="contactEmail" fullWidth margin="normal" value={formData.contactEmail} onChange={handleChange} required />
                  <TextField label="Téléphone de contact" name="contactPhone" fullWidth margin="normal" value={formData.contactPhone} onChange={handleChange} required />
                </>
              )}

              <Box display="flex" justifyContent="space-between" sx={{ mt: 2 }}>
                <Button onClick={handleBack}>Retour</Button>
                <Button onClick={handleNext} variant="contained">Suivant</Button>
              </Box>
            </>
          )}

          {activeStep === 2 && (
            <>
              <Typography variant="h6" align="center">Vérifiez vos informations avant de soumettre</Typography>
              <Button onClick={handleBack}>Retour</Button>
              <Button variant="contained" fullWidth type="submit" sx={{ mt: 2 }}>S'inscrire</Button>
            </>
          )}
        </form>

        {/* Lien vers la page de login */}
        <Typography variant="body2" align="center" sx={{ mt: 3 }}>
          Vous avez déjà un compte ? <Link to="/login">Connectez-vous ici</Link>
        </Typography>
      </Paper>
    </Container>
  );
};

export default Register;
