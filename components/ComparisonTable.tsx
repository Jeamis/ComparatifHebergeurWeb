import React from 'react';
import { hosts } from '../data';
import { Button } from './Button';
import { Check, Info, Star, ChevronRight, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ComparisonTable: React.FC = () => {
  return (
    <>
      {/* --- DESKTOP VIEW (Table) --- */}
      <div className="hidden md:block overflow-x-auto rounded-xl shadow-xl border border-gray-200">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-200 text-gray-700 text-sm uppercase tracking-wider">
              <th className="p-4 font-bold text-gray-800">Hébergeur</th>
              <th className="p-4 font-bold text-gray-800">Note globale</th>
              <th className="p-4 font-bold text-gray-800">Prix Réel</th>
              <th className="p-4 font-bold text-gray-800">Détails</th>
              <th className="p-4 font-bold text-gray-800">Verdict rapide</th>
              <th className="p-4 font-bold text-gray-800">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {hosts.map((host, index) => (
              <tr 
                key={host.id} 
                className={`border-b border-gray-100 transition-colors ${host.isRecommended ? 'bg-yellow-50/50 hover:bg-yellow-50' : 'hover:bg-gray-50'}`}
              >
                {/* Name & Badge */}
                <td className="p-4 relative">
                  {host.badge && (
                    <div className={`inline-flex items-center gap-1 text-[10px] font-black uppercase px-2 py-0.5 rounded-sm mb-1 shadow-sm ${host.badge.color}`}>
                      {host.badge.icon} {host.badge.text}
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                     <span className="font-black text-gray-300 text-lg">#{index + 1}</span>
                     <div className="flex flex-col">
                        <span className={`font-bold text-lg leading-tight ${host.isRecommended ? 'text-lws-dark' : 'text-gray-900'}`}>{host.name}</span>
                        <Link to={host.reviewLink} className="text-xs text-blue-600 hover:underline mt-0.5">Lire l'avis</Link>
                     </div>
                  </div>
                </td>

                {/* Score */}
                <td className="p-4">
                  <div className="flex flex-col items-start">
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-gray-800">{host.score}</span>
                        <span className="text-xs text-gray-400 font-medium">/10</span>
                      </div>
                      <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                              <Star key={i} size={14} fill={i < Math.round(host.score/2) ? "currentColor" : "none"} />
                          ))}
                      </div>
                  </div>
                </td>

                {/* Price */}
                <td className="p-4">
                  <div className="font-bold text-gray-900 text-xl">{host.price}</div>
                  <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Renouvellement inclus</div>
                </td>

                {/* Specs */}
                <td className="p-4 space-y-1.5 min-w-[180px]">
                  <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600 font-medium">Performance</span>
                      <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                              <div key={i} className={`w-3 h-1.5 rounded-sm ${i < host.features.performance ? 'bg-green-500' : 'bg-gray-200'}`} />
                          ))}
                      </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600 font-medium">Support</span>
                      <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                              <div key={i} className={`w-3 h-1.5 rounded-sm ${i < host.features.support ? 'bg-blue-500' : 'bg-gray-200'}`} />
                          ))}
                      </div>
                  </div>
                   <div className="text-[10px] text-gray-500 pt-1">
                      Idéal pour : <span className="font-bold text-gray-700">{host.idealFor}</span>
                  </div>
                </td>

                {/* Verdict */}
                <td className="p-4 text-sm text-gray-700 font-medium border-l border-r border-gray-100/50 italic max-w-[200px]">
                  "{host.verdict}"
                </td>

                {/* CTA */}
                <td className="p-4 text-center">
                  <Button 
                      variant={host.isRecommended ? 'lws-giant' : 'secondary'} 
                      onClick={() => window.open(host.ctaLink, '_blank')}
                      className={`w-full text-sm ${host.isRecommended ? 'py-3 text-base' : 'py-2'}`}
                  >
                      {host.ctaText}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- MOBILE VIEW (Cards) --- */}
      <div className="md:hidden space-y-4">
        {hosts.map((host, index) => (
          <div key={host.id} className={`bg-white rounded-xl shadow-lg border-2 overflow-hidden relative ${host.isRecommended ? 'border-lws-accent ring-2 ring-lws-accent/20' : 'border-gray-100'}`}>
             {host.isRecommended && (
                <div className="bg-lws-accent text-white text-xs font-black uppercase tracking-wider text-center py-1">
                    🏆 Choix de la rédaction 2026
                </div>
             )}
             
             <div className="p-5">
                {/* Header Card */}
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center font-black text-lg text-gray-400 border border-gray-100">
                            #{index + 1}
                        </div>
                        <div>
                            <h3 className="font-bold text-xl text-gray-900 leading-none">{host.name}</h3>
                            <Link to={host.reviewLink} className="text-xs text-blue-600 underline">Lire notre avis</Link>
                        </div>
                    </div>
                    <div className="text-right">
                         <div className="font-black text-xl text-gray-900">{host.price}</div>
                         <div className="flex text-yellow-400 justify-end">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={12} fill={i < Math.round(host.score/2) ? "currentColor" : "none"} />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Features Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded font-medium">{host.datacenters}</span>
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded font-medium">{host.idealFor}</span>
                </div>

                {/* Verdict */}
                <p className="text-sm text-gray-600 italic mb-6 bg-gray-50 p-3 rounded border-l-2 border-gray-300">
                    "{host.verdict}"
                </p>

                {/* CTA */}
                <Button 
                    variant={host.isRecommended ? 'lws-giant' : 'secondary'} 
                    onClick={() => window.open(host.ctaLink, '_blank')}
                    fullWidth
                >
                    {host.ctaText}
                </Button>
             </div>
          </div>
        ))}
      </div>
    </>
  );
};