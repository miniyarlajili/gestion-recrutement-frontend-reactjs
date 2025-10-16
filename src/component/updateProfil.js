// import React, { useState, useEffect } from 'react';

// const UpdateRoleForm = () => {
//     const [user, setUser] = useState({
//         nom: '',
//         prenom: '',
//         email: '',
//         tel: '',
//         password: '',
//         role: ''
//     });
//     const [error, setError] = useState('');
//     const [successMessage, setSuccessMessage] = useState('');

//     // Récupérer les informations de l'utilisateur à l'initialisation du composant (si nécessaire)
//     useEffect(() => {
//         // Récupérer l'utilisateur actuel si besoin (par exemple avec un GET)
//         const token = localStorage.getItem('token');
//         fetch('http://localhost:5000/api/auth/register', {
//             method: 'GET',
//             headers: {
//                 'Authorization': `Bearer ${token}`
//             }
//         })
//         .then(response => response.json())
//         .then(data => {
//             setUser({
//                 nom: data.nom,
//                 prenom: data.prenom,
//                 email: data.email,
//                 tel: data.tel,
//                 role: data.role
//             });
//         })
//         .catch(error => {
//             console.error('Erreur:', error);
//         });
//     }, []);

//     const handleChange = (e) => {
//         setUser({
//             ...user,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         const token = localStorage.getItem('token');
//         const formData = new FormData();
//         formData.append('nom', user.nom);
//         formData.append('prenom', user.prenom);
//         formData.append('email', user.email);
//         formData.append('tel', user.tel);
//         formData.append('password', user.password);
//         formData.append('role', user.role);

//         try {
//             const response = await fetch('http://localhost:5000/api/auth/update', {
//                 method: 'PUT',
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                 },
//                 body: formData,
//             });

//             const data = await response.json();
//             if (response.ok) {
//                 setSuccessMessage(data.message);
//                 setError('');
//             } else {
//                 setError(data.message);
//                 setSuccessMessage('');
//             }
//         } catch (error) {
//             setError('Une erreur est survenue.');
//             setSuccessMessage('');
//             console.error('Erreur:', error);
//         }
//     };

//     return (
//         <div>
//             <h2>Mettre à jour votre profil</h2>
//             {error && <div style={{ color: 'red' }}>{error}</div>}
//             {successMessage && <div style={{ color: 'green' }}>{successMessage}</div>}
//             <form onSubmit={handleSubmit}>
//                 <div>
//                     <label>Nom</label>
//                     <input
//                         type="text"
//                         name="nom"
//                         value={user.nom}
//                         onChange={handleChange}
//                         required
//                     />
//                 </div>
//                 <div>
//                     <label>Prénom</label>
//                     <input
//                         type="text"
//                         name="prenom"
//                         value={user.prenom}
//                         onChange={handleChange}
//                         required
//                     />
//                 </div>
//                 <div>
//                     <label>Email</label>
//                     <input
//                         type="email"
//                         name="email"
//                         value={user.email}
//                         onChange={handleChange}
//                         required
//                     />
//                 </div>
//                 <div>
//                     <label>Téléphone</label>
//                     <input
//                         type="text"
//                         name="tel"
//                         value={user.tel}
//                         onChange={handleChange}
//                         required
//                     />
//                 </div>
//                 <div>
//                     <label>Mot de passe (optionnel)</label>
//                     <input
//                         type="password"
//                         name="password"
//                         value={user.password}
//                         onChange={handleChange}
//                     />
//                 </div>
//                 <div>
//                     <label>Rôle</label>
//                     <select
//                         name="role"
//                         value={user.role}
//                         onChange={handleChange}
//                     >
//                         <option value="admin">Admin</option>
//                         <option value="recruteur">Recruteur</option>
//                         <option value="candidat">Candidat</option>
//                     </select>
//                 </div>
//                 <button type="submit">Mettre à jour</button>
//             </form>
//         </div>
//     );
// };





// export default UpdateRoleForm;
