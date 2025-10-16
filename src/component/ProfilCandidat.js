import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import {
  MDBCol,
  MDBContainer,
  MDBRow,
  MDBCard,
  MDBCardText,
  MDBCardBody,
  MDBCardImage,
  MDBBtn,
  MDBBreadcrumb,
  MDBBreadcrumbItem,
  MDBIcon,
  MDBListGroup,
  MDBListGroupItem
} from 'mdb-react-ui-kit';

export default function ProfilePage() {
  const { id } = useParams();
  const [candidat, setCandidat] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      console.error("ID manquant dans l'URL");
      setLoading(false);
      return;
    }

    axios.get(`/api/recherche/${id}`)
      .then(res => {
        const candidatData = res.data;

        // Normalisation du chemin du CV (on garde juste le nom du fichier)
        if (candidatData.cv) {
          candidatData.cv = candidatData.cv.split('uploads\\')[1] || candidatData.cv.split('uploads/')[1];
        }

        // Normalisation du chemin de l'image si besoin
        if (candidatData.image) {
          candidatData.image = candidatData.image.replace(/\\/g, '/');
        }

        setCandidat(candidatData);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erreur de récupération des données :", error);
        setLoading(false);
      });
  }, [id]);

  const telechargerCV = async (filename) => {
    if (!filename) {
      console.error('Nom du fichier CV manquant');
      return;
    }

    try {
      // Effectue une requête GET pour récupérer le CV
      const response = await axios.get(`/api/cv/${filename}`, {
        responseType: 'blob', // On spécifie qu'on attend une réponse de type 'blob'
      });

      // Crée une URL temporaire pour le téléchargement du fichier
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename); // Nom du fichier à télécharger
      document.body.appendChild(link);
      link.click(); // Lance le téléchargement
    } catch (error) {
      console.error('Erreur lors du téléchargement du CV :', error);
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (!candidat) return <p>Candidat non trouvé</p>;

  return (
    <section style={{ backgroundColor: '#eee' }}>
      <MDBContainer className="py-5">
        <MDBRow>
          <MDBCol>
            <MDBBreadcrumb className="bg-light rounded-3 p-3 mb-4">
              {/* <MDBBreadcrumbItem><a href="#">Accueil</a></MDBBreadcrumbItem>
              <MDBBreadcrumbItem><a href="#">Utilisateurs</a></MDBBreadcrumbItem>
              <MDBBreadcrumbItem active>Profil du candidat</MDBBreadcrumbItem> */}
            </MDBBreadcrumb>
          </MDBCol>
        </MDBRow>

        <MDBRow>
          <MDBCol lg="4">
            <MDBCard className="mb-4">
              <MDBCardBody className="text-center">
                <MDBCardImage
                  src={candidat.image ? `/uploads/${candidat.image.split('uploads')[1]}` : 'https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava3.webp'}
                  alt="avatar"
                  className="rounded-circle"
                  style={{ width: '150px' }}
                  fluid
                />
                <p className="text-muted mb-1">{candidat.niveauEtude}</p>
                <div className="d-flex justify-content-center mb-2">
                  {/* <MDBBtn onClick={() => telechargerCV(candidat.cv)} disabled={!candidat.cv}>Télécharger CV</MDBBtn> */}
                  {/* <MDBBtn outline className="ms-1">Message</MDBBtn> */}
                </div>
              </MDBCardBody>
            </MDBCard>

            <MDBCard className="mb-4 mb-lg-0">
              <MDBCardBody className="p-0">
                <MDBListGroup flush className="rounded-3">
                  <MDBListGroupItem className="d-flex justify-content-between align-items-center p-3">
                    <MDBIcon fas icon="globe" className="fa-lg text-warning" />
                    <MDBCardText>{candidat.siteWeb || 'Non renseigné'}</MDBCardText>
                  </MDBListGroupItem>
                  <MDBListGroupItem className="d-flex justify-content-between align-items-center p-3">
                    <MDBIcon fab icon="linkedin" style={{ color: '#0e76a8' }} />
                    <MDBCardText>{candidat.linkedin || 'Non renseigné'}</MDBCardText>
                  </MDBListGroupItem>
                </MDBListGroup>
              </MDBCardBody>
            </MDBCard>
          </MDBCol>

          <MDBCol lg="8">
            <MDBCard className="mb-4">
              <MDBCardBody>
                <MDBRow>
                  <MDBCol sm="3"><MDBCardText>Nom complet</MDBCardText></MDBCol>
                  <MDBCol sm="9"><MDBCardText className="text-muted">{candidat.userId?.nom} {candidat.userId?.prenom}</MDBCardText></MDBCol>
                </MDBRow>
                <hr />
                <MDBRow>
                  <MDBCol sm="3"><MDBCardText>Email</MDBCardText></MDBCol>
                  <MDBCol sm="9"><MDBCardText className="text-muted">{candidat.userId?.email}</MDBCardText></MDBCol>
                </MDBRow>
                <hr />
                <MDBRow>
                  <MDBCol sm="3"><MDBCardText>Téléphone</MDBCardText></MDBCol>
                  <MDBCol sm="9"><MDBCardText className="text-muted">{candidat.userId?.tel || 'Non renseigné'}</MDBCardText></MDBCol>
                </MDBRow>
                <hr />
                <MDBRow>
                  <MDBCol sm="3"><MDBCardText>Spécialités</MDBCardText></MDBCol>
                  <MDBCol sm="9"><MDBCardText className="text-muted">{candidat.specialites?.length > 0 ? candidat.specialites.join(', ') : 'Non renseigné'}</MDBCardText></MDBCol>
                </MDBRow>
                <hr />
                <MDBRow>
                  <MDBCol sm="3"><MDBCardText>Compétences</MDBCardText></MDBCol>
                  <MDBCol sm="9"><MDBCardText className="text-muted">{candidat.competences?.length > 0 ? candidat.competences.join(', ') : 'Non renseigné'}</MDBCardText></MDBCol>
                </MDBRow>
              </MDBCardBody>
            </MDBCard>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
    </section>
  );
}
