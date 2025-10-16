import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  Divider,
  Stack,
  Chip,
  RadioGroup,
  Radio,
  FormControlLabel,
  FormControl,
  CircularProgress,
} from "@mui/material";
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BusinessIcon from '@mui/icons-material/Business';
import DescriptionIcon from '@mui/icons-material/Description';
import SchoolIcon from '@mui/icons-material/School';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import QuizIcon from '@mui/icons-material/Quiz';
import { motion } from "framer-motion";
import axios from "axios";

axios.defaults.baseURL = "http://localhost:5000";
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    console.log("Token récupéré:", token); // Vérification du token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      console.error("Aucun token trouvé dans localStorage");
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const OfferDetails = () => {
  const { id } = useParams();
  const [offer, setOffer] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // Ajouter un état pour les erreurs

  useEffect(() => {
    const fetchOffer = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`/api/offres/${id}`);
        setOffer(res.data.offer);
      } catch (error) {
        console.error("Erreur lors de la récupération de l'offre", error);
        setError("Erreur lors de la récupération de l'offre.");
      } finally {
        setLoading(false);
      }
    };

    fetchOffer();
  }, [id]);

  const handlePostuler = async () => {
    setError(null); // Réinitialiser les erreurs avant de faire une nouvelle requête
    try {
      const res = await axios.get(`/api/offres/offer/${offer._id}`);
      if (res.data.quiz) {
        setQuiz(res.data.quiz);
        setShowQuiz(true);
        setAnswers([]); // Réinitialiser les réponses
        setResult(null); // Réinitialiser les résultats
      } else {
        setError("Aucun quiz associé à cette offre.");
      }
    } catch (error) {
      console.error("Erreur lors de la récupération du quiz", error);
      setError("Erreur lors de la récupération du quiz.");
    }
  };

  const handleAnswerChange = (questionId, selectedAnswer) => {
    setAnswers(prevAnswers => {
      const newAnswers = prevAnswers.filter(ans => ans.questionId !== questionId);
      newAnswers.push({ questionId, selectedAnswer });
      return newAnswers;
    });
  };

  const submitQuiz = async (answers, offerId) => {
    try {
      const response = await axios.post('/api/offres/submit', { offerId, answers });
      setResult(response.data); // Affiche les résultats
    } catch (error) {
      console.error("Erreur lors de la soumission du quiz", error);
      setError("Erreur lors de la soumission du quiz.");
    }
  };

  if (loading) return <CircularProgress sx={{ marginTop: 3 }} />;

  if (!offer) return <Typography textAlign="center">Offre introuvable</Typography>;

  return (
    <Box display="flex" flexDirection="column" alignItems="center" px={2} py={5}>
      <Typography variant="h3" fontWeight={700} textAlign="center" color="#0d47a1" mb={4}>
        Détails de l'offre de stage
      </Typography>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ width: "100%", maxWidth: 1100 }}
      >
        <Paper elevation={4} sx={{ borderRadius: 4, overflow: 'hidden' }}>
          {/* <Box
            component="img"
            src="https://source.unsplash.com/featured/?office,workspace"
            alt="Image de l'offre"
            sx={{ width: "100%", height: 250, objectFit: "cover" }}
          /> */}

          <Box p={5}>
            <Typography variant="h4" fontWeight={600} color="#1976d2" gutterBottom>
              {offer.title}
            </Typography>

            <Divider sx={{ mb: 3 }} />

            <Stack spacing={2}>
              <Typography variant="subtitle1" color="text.secondary">
                <WorkOutlineIcon fontSize="small" sx={{ mr: 1 }} />
                <strong>Domaine :</strong> {offer.domain}
              </Typography>

              <Typography variant="subtitle1" color="text.secondary">
                <LocationOnIcon fontSize="small" sx={{ mr: 1 }} />
                <strong>Localisation :</strong> {offer.location}
              </Typography>

              <Typography variant="subtitle1" color="text.secondary">
                <BusinessIcon fontSize="small" sx={{ mr: 1 }} />
                <strong>Entreprise :</strong> {offer.recruiterId?.companyName || "N/A"}
              </Typography>

              <Typography variant="subtitle1" color="text.secondary">
                <DescriptionIcon fontSize="small" sx={{ mr: 1 }} />
                <strong>Description :</strong> {offer.description || "Pas de description disponible"}
              </Typography>

              <Stack direction="row" spacing={1}>
                <Chip icon={<SchoolIcon />} label={`Niveau : ${offer.level || "N/A"}`} color="primary" />
                <Chip icon={<AccessTimeIcon />} label={`Durée : ${offer.duration || "N/A"}`} color="success" />
              </Stack>
            </Stack>

            <Box mt={5}>
              <Typography variant="h6" gutterBottom>
                À propos de {offer.recruiterId?.companyName || "l’entreprise"}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Cette entreprise est spécialisée dans le domaine de {offer.domain.toLowerCase()}. Elle propose des opportunités aux jeunes talents souhaitant évoluer dans un environnement dynamique et stimulant.
              </Typography>
            </Box>

            {/* <Button
              variant="contained"
              size="large"
              sx={{
                mt: 4,
                backgroundColor: "#2e7d32",
                textTransform: "none",
                fontWeight: 500,
                borderRadius: 2,
                '&:hover': { backgroundColor: "#1b5e20" },
              }}
              onClick={handlePostuler}
            >
              Postuler à cette offre
            </Button> */}

            {error && (
              <Typography color="error" sx={{ mt: 2 }}>
                {error}
              </Typography>
            )}

            {showQuiz && quiz && (
              <Box mt={5}>
                <Typography variant="h5" gutterBottom>
                  <QuizIcon sx={{ mr: 1 }} />
                  Quiz de sélection
                </Typography>

                {quiz?.questions && quiz.questions.length > 0 ? (
                  quiz.questions.map((question, index) => (
                    <Box key={question._id} my={2}>
                      <Typography variant="subtitle1" fontWeight={500}>
                        {index + 1}. {question.question}
                      </Typography>
                      <FormControl component="fieldset">
                        <RadioGroup
                          value={answers.find(ans => ans.questionId === question._id)?.selectedAnswer || ""}
                          onChange={(e) => handleAnswerChange(question._id, e.target.value)}
                        >
                          {question.options.map((option, i) => (
                            <FormControlLabel
                              key={i}
                              value={option}
                              control={<Radio />}
                              label={option}
                            />
                          ))}
                        </RadioGroup>
                      </FormControl>
                    </Box>
                  ))
                ) : (
                  <Typography>Aucune question disponible.</Typography>
                )}

                <Button
                  variant="contained"
                  sx={{ mt: 3 }}
                  onClick={() => submitQuiz(answers, offer._id)}
                >
                  Soumettre
                </Button>

                {result && (
                  <Box mt={3}>
                    <Typography variant="h6">Résultat :</Typography>
                    <Typography>Score : {result.score}</Typography>
                    <Typography>Fautes :</Typography>
                    <ul>
                      {result.mistakes.map((m, i) => (
                        <li key={i}>
                          <strong>{m.question}</strong><br />
                          Réponse correcte : {m.correctAnswer}<br />
                          Votre réponse : {m.selectedAnswer}
                        </li>
                      ))}
                    </ul>
                  </Box>
                )}
              </Box>
            )}
          </Box>
        </Paper>
      </motion.div>
    </Box>
  );
};

export default OfferDetails;
