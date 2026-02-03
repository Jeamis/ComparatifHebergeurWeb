import React, { useState, useEffect } from 'react';
import { Button } from '../components/Button';
import { Copy, Check, Gift, Tag, ShoppingCart, Clock } from 'lucide-react';
import { useLocation } from 'react-router-dom';

interface PromoData {
    title: string;
    meta: string;
    h1: string;
    code: string;
    offer: string;
    description: string;
    link: string;
    theme: 'lws' | 'hd' | 'generic';
    ctaText?: string;
}

const promos: Record<string, PromoData> = {
    '/code-promo-lws': {
        title: "Code promo LWS 2026 : réduction hébergement web",
        meta: "Code promo LWS à jour pour économiser sur votre hébergement web.",
        h1: "Profitez du meilleur prix sur LWS",
        code: "LWS-LINK-26",
        offer: "Jusqu'à -75% + Domaine Offert",
        description: "En passant par notre lien, vous bénéficiez des meilleures offres LWS actuellement disponibles, sans surcoût. Les promotions sont mises à jour régulièrement.",
        link: "https://www.lws.fr",
        theme: 'lws',
        ctaText: "Activer le code promo LWS"
    },
    '/code-promo-hebergeur-discount': {
        title: "Code promo Hébergeur Discount 2026",
        meta: "Profitez des meilleures réductions Hébergeur Discount.",
        h1: "Code promo Hébergeur Discount",
        code: "HD-PROMO-26",
        offer: "3 Mois Offerts + -10%",
        description: "Réduction immédiate cumulable avec les promotions en cours. Idéal pour tester l'hébergeur le moins cher du marché.",
        link: "#", // Replace with real link
        theme: 'hd'
    },
    '/bon-plan-hebergement-web': {
        title: "Bon plan hébergement web : les meilleures offres",
        meta: "Les meilleurs bons plans pour payer moins cher son hébergement web.",
        h1: "Bons plans hébergement web",
        code: "BEST-DEAL-26",
        offer: "Le Meilleur Rapport Qualité/Prix",
        description: "Notre algorithme a sélectionné l'offre du moment. Actuellement, c'est l'offre LWS Perso qui offre le plus de fonctionnalités pour le prix le plus bas.",
        link: "https://www.lws.fr",
        theme: 'generic'
    }
};

export const PromoCode: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  
  // Default to LWS if route not found (fallback)
  const data = promos[currentPath] || promos['/code-promo-lws'];

  useEffect(() => {
    document.title = data.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', data.meta);
    }
  }, [data]);

  const handleCopy = () => {
    navigator.clipboard.writeText(data.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    // Simulate redirect after copy for conversion
    setTimeout(() => window.open(data.link, '_blank'), 1500);
  };

  // Theme styles
  const styles = {
    lws: {
        bg: "bg-lws-dark",
        accent: "bg-lws-accent",
        text: "text-blue-200",
        border: "border-lws-accent",
        iconBg: "bg-orange-100 text-lws-accent"
    },
    hd: {
        bg: "bg-green-800",
        accent: "bg-green-500",
        text: "text-green-100",
        border: "border-green-400",
        iconBg: "bg-green-100 text-green-700"
    },
    generic: {
        bg: "bg-slate-900",
        accent: "bg-blue-600",
        text: "text-slate-300",
        border: "border-blue-400",
        iconBg: "bg-blue-100 text-blue-700"
    }
  };

  const theme = styles[data.theme];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className={`${theme.bg} text-white py-16 px-4 text-center transition-colors duration-300`}>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4">{data.h1}</h1>
        <div className="flex items-center justify-center gap-2 text-sm font-medium opacity-90">
             <Clock size={16} /> Mis à jour : Mars 2026
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 -mt-10">
        {/* Main Coupon Card */}
        <div className={`bg-white rounded-xl shadow-2xl overflow-hidden border-2 border-dashed ${theme.border} relative`}>
            <div className={`absolute top-0 right-0 ${theme.accent} text-white text-xs font-bold px-3 py-1 rounded-bl-lg`}>
                Vérifié
            </div>
            <div className="p-8 text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${theme.iconBg}`}>
                    {data.theme === 'hd' ? <Tag size={32} /> : <Gift size={32} />}
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{data.offer}</h2>
                <p className="text-gray-600 mb-8">{data.description}</p>
                
                <div className="bg-gray-100 rounded-lg p-2 max-w-sm mx-auto flex items-center justify-between border border-gray-300">
                    <div className="font-mono font-bold text-lg text-gray-800 px-4 tracking-wider truncate">
                        {data.code}
                    </div>
                    <button 
                        onClick={handleCopy}
                        className={`${data.theme === 'lws' ? 'bg-lws' : theme.accent} text-white px-4 py-2 rounded-md font-bold hover:opacity-90 transition-opacity flex items-center gap-2 shrink-0`}
                    >
                        {copied ? <Check size={18}/> : <Copy size={18}/>}
                        {copied ? 'Copié !' : 'Copier'}
                    </button>
                </div>
                <p className="text-xs text-gray-400 mt-4">Le site s'ouvrira dans un nouvel onglet automatiquement.</p>
            </div>
            <div className="bg-gray-50 p-4 border-t border-gray-100 text-center">
                <Button variant={data.theme === 'lws' ? 'lws-giant' : 'primary'} onClick={() => window.open(data.link, '_blank')} className="w-full md:w-auto">
                    {data.ctaText || "Activer l'offre maintenant"}
                </Button>
                <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-wide">
                    Aucun surcoût – lien affilié
                </p>
            </div>
        </div>

        {/* Instructions */}
        <div className="mt-12 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Comment utiliser le code promo ?</h3>
            <ol className="relative border-l border-gray-200 space-y-8 ml-4">
                <li className="mb-10 ml-6">
                    <span className="absolute flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full -left-4 ring-4 ring-white">
                        <span className="font-bold text-gray-700">1</span>
                    </span>
                    <h4 className="font-bold text-lg mb-1">Cliquez sur "Copier" ou sur le bouton d'activation</h4>
                    <p className="text-gray-600">Le code sera copié dans votre presse-papier et la page officielle s'ouvrira.</p>
                </li>
                <li className="mb-10 ml-6">
                    <span className="absolute flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full -left-4 ring-4 ring-white">
                        <span className="font-bold text-gray-700">2</span>
                    </span>
                    <h4 className="font-bold text-lg mb-1">Choisissez votre hébergement</h4>
                    <p className="text-gray-600">Ajoutez l'hébergement de votre choix au panier.</p>
                </li>
                <li className="ml-6">
                    <span className="absolute flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full -left-4 ring-4 ring-white">
                        <span className="font-bold text-gray-700">3</span>
                    </span>
                    <h4 className="font-bold text-lg mb-1">La réduction s'applique</h4>
                    <p className="text-gray-600">Collez le code dans la case "Code Promo" ou vérifiez que la réduction automatique est bien appliquée.</p>
                </li>
            </ol>
        </div>
      </div>
    </div>
  );
};