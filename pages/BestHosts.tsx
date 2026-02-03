import React from 'react';
import { ComparisonTable } from '../components/ComparisonTable';
import { Check, Shield, Zap } from 'lucide-react';

export const BestHosts: React.FC = () => {
  return (
    <div className="bg-white pb-20">
      <div className="bg-slate-900 text-white py-16 px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4">Les Meilleurs Hébergeurs Web 2026</h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">Comparatif technique et tarifs mis à jour en Mars 2026.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-12">
            <ComparisonTable />
        </div>

        <div className="max-w-4xl mx-auto prose prose-blue">
            <h2>Critères de sélection du meilleur hébergeur</h2>
            <p>
                Pour établir ce classement, nous avons retenu 3 critères fondamentaux qui impactent directement la réussite de votre projet web :
            </p>
            <div className="grid md:grid-cols-3 gap-6 not-prose my-8">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <Zap className="text-yellow-500 mb-3" size={24}/>
                    <h3 className="font-bold mb-2">Performance (TTFB)</h3>
                    <p className="text-sm text-gray-600">Le temps de réponse du serveur doit être inférieur à 200ms pour un bon référencement Google.</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <Shield className="text-blue-500 mb-3" size={24}/>
                    <h3 className="font-bold mb-2">Sécurité</h3>
                    <p className="text-sm text-gray-600">Certificat SSL gratuit, anti-DDoS et sauvegardes automatiques sont obligatoires en 2026.</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <Check className="text-green-500 mb-3" size={24}/>
                    <h3 className="font-bold mb-2">Facilité</h3>
                    <p className="text-sm text-gray-600">Le panneau de gestion doit être compréhensible sans diplôme d'ingénieur.</p>
                </div>
            </div>
            <h3>Pourquoi nous recommandons LWS ?</h3>
            <p>
                LWS arrive systématiquement en tête de nos tests de vitesse en France. Leurs serveurs sont physiquement basés à Paris, ce qui garantit une latence minimale pour un public français. De plus, leur support client est l'un des rares à répondre par téléphone sans surtaxe.
            </p>
        </div>
      </div>
    </div>
  );
};