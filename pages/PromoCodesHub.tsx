import React from 'react';
import { Link } from 'react-router-dom';
import { Ticket, Scissors } from 'lucide-react';

export const PromoCodesHub: React.FC = () => {
  const promos = [
    {
        name: "LWS",
        offer: "-17% + Domaine Offert",
        code: "LWS-LINK-26",
        link: "/code-promo-lws",
        valid: true
    },
    {
        name: "Hébergeur Discount",
        offer: "3 mois offerts",
        code: "HD-PROMO-26",
        link: "/code-promo-hebergeur-discount",
        valid: true
    },
    {
        name: "Bon Plan Web",
        offer: "Meilleure Offre Actuelle",
        code: "BEST-DEAL-26",
        link: "/bon-plan-hebergement-web",
        valid: true
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="bg-indigo-900 text-white py-16 px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4">Codes Promo Hébergement</h1>
        <p className="text-xl text-indigo-200 max-w-2xl mx-auto">
            Économisez sur votre hébergement web avec nos coupons vérifiés.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 -mt-10">
        <div className="space-y-6">
            {promos.map((promo, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-indigo-500 to-purple-500"></div>
                    
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                            <h3 className="text-xl font-bold text-gray-900">{promo.name}</h3>
                            {promo.valid && <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded font-bold uppercase">Validé</span>}
                        </div>
                        <p className="text-gray-600 font-medium">{promo.offer}</p>
                    </div>

                    <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg border border-dashed border-gray-300">
                        <Scissors className="text-gray-400" size={20} />
                        <span className="font-mono font-bold text-lg text-gray-800">{promo.code}</span>
                    </div>

                    <Link to={promo.link} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors text-center min-w-[120px]">
                        Utiliser
                    </Link>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};