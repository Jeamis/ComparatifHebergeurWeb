import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Monitor, DollarSign, Shield, Server, HelpCircle } from 'lucide-react';

export const Guides: React.FC = () => {
  const guides = [
    {
        title: "Guide Hébergement Web",
        desc: "Les bases pour comprendre : domaine, serveur, fichiers.",
        link: "/guide-hebergement-web",
        icon: <BookOpen size={24}/>,
        color: "bg-blue-100 text-blue-600"
    },
    {
        title: "Mutualisé vs VPS vs Cloud",
        desc: "Comprendre les différences techniques simplement.",
        link: "/difference-mutualise-vps-cloud",
        icon: <Server size={24}/>,
        color: "bg-purple-100 text-purple-600"
    },
    {
        title: "Comment choisir ?",
        desc: "La checklist des 5 critères vitaux en 2026.",
        link: "/comment-choisir-hebergeur",
        icon: <HelpCircle size={24}/>,
        color: "bg-green-100 text-green-600"
    },
    {
        title: "Créer un site WordPress",
        desc: "Tutoriel étape par étape pour les débutants.",
        link: "/hebergeur-web-debutant",
        icon: <Monitor size={24}/>,
        color: "bg-indigo-100 text-indigo-600"
    },
    {
        title: "Meilleur Hébergeur WordPress",
        desc: "Comparatif technique des offres spécialisées.",
        link: "/meilleur-hebergeur-wordpress",
        icon: <BookOpen size={24}/>,
        color: "bg-orange-100 text-orange-600"
    },
    {
        title: "LWS vs OVH",
        desc: "Le duel des géants français.",
        link: "/lws-ou-ovh",
        icon: <Shield size={24}/>,
        color: "bg-red-100 text-red-600"
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="bg-gray-50 py-16 px-4 text-center border-b border-gray-200">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-gray-900">Guides & Conseils</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Devenez un expert de l'hébergement web grâce à nos dossiers complets.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guides.map((guide, idx) => (
                <Link key={idx} to={guide.link} className="block group">
                    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow h-full flex flex-col items-start">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${guide.color} group-hover:scale-110 transition-transform`}>
                            {guide.icon}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-lws transition-colors">
                            {guide.title}
                        </h3>
                        <p className="text-gray-600">
                            {guide.desc}
                        </p>
                    </div>
                </Link>
            ))}
        </div>
      </div>
    </div>
  );
};