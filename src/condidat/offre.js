import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Grid,
  Card,
  CardContent,
  Typography,
  CardActions,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import BusinessIcon from "@mui/icons-material/Business";
import { CandidateDashboard } from "./Dash";
import { jwtDecode } from "jwt-decode";

const getToken = () => {
  return localStorage.getItem("token");
};
const getCandidateIdFromToken = () => {
  const token = localStorage.getItem("token"); // Récupérer le token depuis le localStorage

  if (!token) {
    console.error("Token manquant");
    return null;
  }

  try {
    const decoded = jwtDecode(token); // Décoder le token
    return decoded.id; // Assurez-vous que l'ID du candidat est dans le payload du token
  } catch (error) {
    console.error("Erreur lors du décodage du token :", error);
    return null;
  }
};
const OffersList = () => {
  const [offers, setOffers] = useState([]);
  const [search, setSearch] = useState({
    title: "",
    domain: "",
    location: "",
  });
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]); // Réponses du candidat
  const [openQuiz, setOpenQuiz] = useState(false); // Ouverture du dialog pour le quiz
  const [quizResult, setQuizResult] = useState(null); // Résultat du quiz

  const fetchOffers = async () => {
    try {
      const params = new URLSearchParams(search);
      const response = await fetch(`http://localhost:5000/api/offres/search?${params}`);
      const data = await response.json();
      setOffers(data.offres || []);
    } catch (error) {
      console.error("Erreur lors du chargement des offres :", error);
    }
  };

  const fetchQuiz = async (offerId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/offres/offer/${offerId}`);
      const data = await response.json();
      setQuiz(data.quiz); // Récupérer le quiz associé à l'offre
      setOpenQuiz(true); // Ouvrir le dialog du quiz
    } catch (error) {
      console.error("Erreur lors de la récupération du quiz :", error);
    }
  };

  // Gestion du changement de réponse
  const handleAnswerChange = (questionId, selectedAnswer) => {
    setAnswers((prevAnswers) => {
      const updatedAnswers = prevAnswers.filter((ans) => ans.questionId !== questionId);
      updatedAnswers.push({ questionId, selectedAnswer });
      return updatedAnswers;
    });
  };

  const handleSubmitQuiz = async () => {
    const token = getToken(); // Récupérer le token
    if (!token) {
      console.error("Token manquant, l'utilisateur doit être authentifié");
      return;
    }
  
    if (!quiz) {
      console.error("Quiz non trouvé");
      return;
    }
  
    if (answers.length === 0) {
      console.error("Aucune réponse soumise");
      return;
    }
  
    try {
      const offerId = quiz.offerId;
      const candidateId = getCandidateIdFromToken(); // Récupérer l'ID du candidat depuis le token
  
      const response = await fetch("http://localhost:5000/api/offres/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`, // Ajouter le token dans l'en-tête
        },
        body: JSON.stringify({
          offerId,
          candidateId,
          answers,
        }),
      });
  
      if (response.status === 401) {
        console.error("Non autorisé : le token est invalide ou expiré");
        return;
      }
  
      const data = await response.json();
      alert("Quiz soumis avec succès : " + data.scorePercentage + "%");
      setOpenQuiz(false); // Fermer le quiz après soumission
    } catch (error) {
      console.error("Erreur lors de la soumission du quiz :", error);
    }
  };
  
  
  useEffect(() => {
    fetchOffers();
  }, []);

  const handleSearch = () => {
    fetchOffers();
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Box sx={{ width: 240, flexShrink: 0 }}>
        <CandidateDashboard />
      </Box>

      <Box sx={{ flexGrow: 1, paddingTop: "70px", paddingLeft: "240px", backgroundColor: "#F8FAFC", overflowY: "auto" }}>
        <Box sx={{ padding: "24px", minHeight: "calc(100vh - 70px)", maxWidth: "1400px", margin: "0 auto" }}>
          {/* Recherche */}
          <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)", padding: "24px", marginBottom: "24px", width: "100%" }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: "#1E293B", marginBottom: "8px" }}>
              🔍 Rechercher des Offres de Stage
            </Typography>
            <Typography variant="body1" sx={{ color: "#64748B" }}>
              Trouvez les offres qui vous intéressent en filtrant selon vos critères.
            </Typography>
          </Box>

          {/* Formulaire de recherche */}
          <Box display="flex" flexWrap="wrap" gap={4} mb={4}>
            <Box display="flex" flexDirection="column" sx={{ flex: 1 }}>
              <Typography variant="subtitle2" mb={0.5}>Titre</Typography>
              <TextField
                name="title"
                placeholder="Ex: Développeur React"
                variant="outlined"
                onChange={(e) => setSearch({ ...search, title: e.target.value })}
                fullWidth
                sx={{
                  borderRadius: "8px",
                  "& .MuiInputBase-root": { backgroundColor: "#F1F5F9" },
                }}
              />
            </Box>
            <Box display="flex" flexDirection="column" sx={{ flex: 1 }}>
              <Typography variant="subtitle2" mb={0.5}>Domaine</Typography>
              <TextField
                name="domain"
                placeholder="Ex: Informatique"
                variant="outlined"
                onChange={(e) => setSearch({ ...search, domain: e.target.value })}
                fullWidth
                sx={{
                  borderRadius: "8px",
                  "& .MuiInputBase-root": { backgroundColor: "#F1F5F9" },
                }}
              />
            </Box>
            <Box display="flex" flexDirection="column" justifyContent="flex-end" sx={{ flex: 1 }}>
              <Button
                variant="contained"
                startIcon={<SearchIcon />}
                onClick={handleSearch}
                sx={{
                  height: "56px",
                  backgroundColor: "#1976d2",
                  "&:hover": { backgroundColor: "#1565c0" },
                }}
              >
                Rechercher
              </Button>
            </Box>
          </Box>

          {/* Liste des offres */}
          <Grid container spacing={3}>
            {offers.map((offer) => (
              <Grid item xs={12} md={4} key={offer._id}>
                <Card sx={{ borderRadius: "16px", boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)", backgroundColor: "#fff" }}>
                  <CardContent>
                    <Typography variant="h6" color="#1976d2" fontWeight={600}>
                      <strong>Titre :</strong> {offer.title}
                    </Typography>
                    <Typography variant="body1" mt={1} display="flex" alignItems="center" gap={1}>
                      <WorkOutlineIcon fontSize="small" />
                      <strong>Domaine :</strong> {offer.domain}
                    </Typography>
                    <Typography variant="body1" mt={1} display="flex" alignItems="center" gap={1}>
                      <LocationOnIcon fontSize="small" />
                      <strong>Localisation :</strong> {offer.location}
                    </Typography>
                    <Typography variant="body1" mt={1} display="flex" alignItems="center" gap={1}>
                      <BusinessIcon fontSize="small" />
                      <strong>Entreprise :</strong> {offer.recruiterId?.companyName || "N/A"}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: "flex-end", display: "flex", gap: 1, px: 2, pb: 2 }}>
                    <Button
                      size="small"
                      variant="contained"
                      sx={{
                        backgroundColor: "#1976d2",
                        "&:hover": { backgroundColor: "#1565c0" },
                      }}
                      component="a"
                      href={`/offers/${offer._id}`}
                    >
                      Voir plus
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      sx={{
                        backgroundColor: "#2e7d32",
                        "&:hover": { backgroundColor: "#1b5e20" },
                      }}
                      onClick={() => fetchQuiz(offer._id)} // Récupérer le quiz au clic
                    >
                      Postuler
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Résultat du quiz */}
          {quizResult && (
            <Box sx={{ marginTop: 3 }}>
              <Typography variant="h6">Résultat du Quiz</Typography>
              <Typography variant="body1">Votre score : {quizResult.scorePercentage}%</Typography>
              <Typography variant="body1">Commentaires : {quizResult.feedback}</Typography>
            </Box>
          )}
        </Box>
      </Box>

      {/* Dialog du quiz */}
      <Dialog open={openQuiz} onClose={() => setOpenQuiz(false)}>
        <DialogTitle>Quiz pour l'offre</DialogTitle>
        <DialogContent>
          {quiz ? (
            quiz.questions.map((question) => (
              <Box key={question._id} mb={2}>
                <Typography variant="body1" fontWeight="bold">{question.question}</Typography>
                {question.options.map((option, index) => (
                  <FormControlLabel
                    key={index}
                    control={<Checkbox onChange={() => handleAnswerChange(question._id, option)} />}
                    label={option}
                  />
                ))}
              </Box>
            ))
          ) : (
            <Typography variant="body1">Chargement du quiz...</Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenQuiz(false)} color="primary">Fermer</Button>
          <Button onClick={handleSubmitQuiz} color="primary">Soumettre</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default OffersList;
