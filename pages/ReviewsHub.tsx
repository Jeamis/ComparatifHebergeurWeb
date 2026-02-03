import React from 'react';
import { Link } from 'react-router-dom';
import { hosts } from '../data';
import { Star, ArrowRight } from 'lucide-react';

export const ReviewsHub: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="bg-gray-50 py-16 px-4 text-center border-b border-gray-200">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-gray-900">Avis Hébergeurs Web</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Nos tests complets et impartiaux pour chaque hébergeur du marché.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hosts.map((host) => (
                <Link key={host.id} to={host.reviewLink} className="group block bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
                    <div className="h-32 bg-gray-100 flex items-center justify-center p-6 border-b border-gray-100 relative">
                         {host.badge && (
                            <span className={`absolute top-4 right-4 text-xs font-bold px-2 py-1 rounded-full ${host.badge.color}`}>
                                {host.badge.text}
                            </span>
                        )}
                        <img src={host.logo} alt={host.name} className="max-h-16 opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0" />
                    </div>
                    <div className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-bold text-gray-900">{host.name}</h3>
                            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                                <span className="font-bold text-yellow-700">{host.score}</span>
                                <Star size={14} className="fill-yellow-500 text-yellow-500" />
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-6 line-clamp-2">
                            {host.verdict}
                        </p>
                        <div className="flex items-center text-lws font-bold text-sm group-hover:translate-x-1 transition-transform">
                            Lire le test complet <ArrowRight size={16} className="ml-1" />
                        </div>
                    </div>
                </Link>
            ))}
        </div>
      </div>
    </div>
  );
};