import { Link } from "react-router-dom";
import { Home, MessageCircle, Search, User, FilePlus, CheckCircle, Calendar, Heart } from "lucide-react";

export function Sidebar() {
  return (
    <div className="w-64 bg-blue-700 text-white flex flex-col p-4 space-y-6">
      <h1 className="text-2xl font-bold mb-10">Recruteur</h1>
      <nav className="flex flex-col space-y-4">
        <Link className="flex items-center space-x-2 hover:bg-blue-800 p-2 rounded" to="/offres">
          <Home size={20} />
          <span>Offres</span>
        </Link>
        <Link className="flex items-center space-x-2 hover:bg-blue-800 p-2 rounded" to="/chat/candidat">
          <MessageCircle size={20} />
          <span>Messagerie</span>
        </Link>
        <Link className="flex items-center space-x-2 hover:bg-blue-800 p-2 rounded" to="/condidatsearch">
          <Search size={20} />
          <span>Recherche Candidats</span>
        </Link>
        <Link className="flex items-center space-x-2 hover:bg-blue-800 p-2 rounded" to="/profil/1">
          <User size={20} />
          <span>Profil Candidat</span>
        </Link>
        <Link className="flex items-center space-x-2 hover:bg-blue-800 p-2 rounded" to="/add-quiz/1">
          <FilePlus size={20} />
          <span>Ajouter Quiz</span>
        </Link>
        <Link className="flex items-center space-x-2 hover:bg-blue-800 p-2 rounded" to="/reponse">
          <CheckCircle size={20} />
          <span>Réponses</span>
        </Link>
        <Link className="flex items-center space-x-2 hover:bg-blue-800 p-2 rounded" to="/entretien">
          <Calendar size={20} />
          <span>Entretiens</span>
        </Link>
        <Link className="flex items-center space-x-2 hover:bg-blue-800 p-2 rounded" to="/favori">
          <Heart size={20} />
          <span>Favoris</span>
        </Link>
      </nav>
    </div>
  );
}
