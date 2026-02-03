import React from 'react';
import { Button } from './Button';
import { ShieldCheck, Star } from 'lucide-react';

export const StickyCTA: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 z-50 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.15)] pb-safe">
        <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col">
                <span className="text-xs font-bold text-gray-900 flex items-center gap-1">
                    <span className="text-lws-accent">★</span> Top Choix 2026
                </span>
                <span className="text-[10px] text-gray-500">Satisfait ou remboursé</span>
            </div>
            <Button variant="lws-giant" className="py-2.5 px-4 text-sm flex-1 shadow-none">
                Voir l'offre LWS
            </Button>
        </div>
    </div>
  );
};