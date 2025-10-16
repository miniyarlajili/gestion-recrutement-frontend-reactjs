import React, { useState } from 'react';
import { TextField, Button, Typography, Box, Grid, Snackbar, Alert } from '@mui/material';
import { Add, Save } from '@mui/icons-material';

const AjouterQuiz = ({ offerId }) => {
  const [questions, setQuestions] = useState([{ question: '', options: ['', '', '', ''], answer: '' }]);
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleChange = (index, field, value) => {
    const updatedQuestions = [...questions];
    if (field === 'question') {
      updatedQuestions[index].question = value;
    } else if (field.startsWith('option')) {
      const optionIndex = parseInt(field.split('-')[1]);
      updatedQuestions[index].options[optionIndex] = value;
    } else if (field === 'answer') {
      updatedQuestions[index].answer = value;
    }
    setQuestions(updatedQuestions);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { question: '', options: ['', '', '', ''], answer: '' }
    ]);
  };

  const submitQuiz = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/offres/quiz/${offerId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ questions })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        setFormSubmitted(true);
        setQuestions([{ question: '', options: ['', '', '', ''], answer: '' }]);
      } else {
        setMessage(data.message || "Erreur lors de l'envoi");
      }
    } catch (error) {
      console.error(error);
      setMessage("Erreur serveur");
    }
    setOpenSnackbar(true);
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 800, margin: '0 auto', padding: 3, backgroundColor: '#f5f5f5', borderRadius: 2 }}>
      <Typography variant="h4" align="center" color="primary" sx={{ marginBottom: 3 }}>
        Créer un Quiz pour l'offre
      </Typography>

      {questions.map((q, index) => (
        <Box key={index} sx={{ marginBottom: 3, padding: 2, backgroundColor: 'white', borderRadius: 2, boxShadow: 1 }}>
          <TextField
            label={`Question ${index + 1}`}
            variant="outlined"
            fullWidth
            value={q.question}
            onChange={(e) => handleChange(index, 'question', e.target.value)}
            sx={{ marginBottom: 2 }}
          />
          {q.options.map((opt, optIndex) => (
            <TextField
              key={optIndex}
              label={`Option ${optIndex + 1}`}
              variant="outlined"
              fullWidth
              value={opt}
              onChange={(e) => handleChange(index, `option-${optIndex}`, e.target.value)}
              sx={{ marginBottom: 2 }}
            />
          ))}
          <TextField
            label="Réponse correcte"
            variant="outlined"
            fullWidth
            value={q.answer}
            onChange={(e) => handleChange(index, 'answer', e.target.value)}
            sx={{ marginBottom: 2 }}
          />
        </Box>
      ))}

      <Grid container spacing={2} justifyContent="space-between" sx={{ marginTop: 3 }}>
        <Grid item>
          <Button
            variant="contained"
            color="secondary"
            startIcon={<Add />}
            onClick={addQuestion}
            sx={{ borderRadius: 3 }}
          >
            Ajouter une question
          </Button>
        </Grid>
        <Grid item>
          <Button
            variant="contained"
            color="primary"
            startIcon={<Save />}
            onClick={submitQuiz}
            sx={{ borderRadius: 3 }}
          >
            Sauvegarder le quiz
          </Button>
        </Grid>
      </Grid>

      {message && (
        <Snackbar open={openSnackbar} autoHideDuration={6000} onClose={() => setOpenSnackbar(false)}>
          <Alert onClose={() => setOpenSnackbar(false)} severity={formSubmitted ? 'success' : 'error'} sx={{ width: '100%' }}>
            {message}
          </Alert>
        </Snackbar>
      )}
    </Box>
  );
};

export default AjouterQuiz;
