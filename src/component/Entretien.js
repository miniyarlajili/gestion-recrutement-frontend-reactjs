import axios from "axios";
import { useState } from "react";

const EntretienInvite = ({ reponseId, candidatId, recruteurId, recruteurEmail }) => {
  const [formData, setFormData] = useState({
    jour: "",
    date: "",
    heure: "",
    lieu: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const envoyerInvitation = async () => {
    try {
      const response = await axios.post(
        `http://localhost:5000/favori/${reponseId}/${candidatId}`, // à adapter selon ton URL backend
        {
          ...formData,
          recruteurEmail,
          recruteurId
        }
      );
      alert("Invitation envoyée avec succès !");
      console.log(response.data);
    } catch (error) {
      console.error("Erreur :", error.response?.data || error.message);
      alert("Erreur lors de l'envoi de l'invitation.");
    }
  };

  return (
    <div className="p-4 shadow-md bg-white rounded-lg w-full max-w-md">
      <h2 className="text-xl font-semibold mb-4">Inviter à un entretien</h2>
      <input
        name="jour"
        placeholder="Jour (ex: Lundi)"
        onChange={handleChange}
        className="mb-2 p-2 border w-full rounded"
      />
      <input
        name="date"
        type="date"
        onChange={handleChange}
        className="mb-2 p-2 border w-full rounded"
      />
      <input
        name="heure"
        type="time"
        onChange={handleChange}
        className="mb-2 p-2 border w-full rounded"
      />
      <input
        name="lieu"
        placeholder="Lieu"
        onChange={handleChange}
        className="mb-2 p-2 border w-full rounded"
      />
      <button
        onClick={envoyerInvitation}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Envoyer l'invitation
      </button>
    </div>
  );
};

export default EntretienInvite;
