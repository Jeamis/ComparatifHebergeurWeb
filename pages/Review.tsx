import React, { useEffect } from 'react';
import { Navigate, Link, useLocation } from 'react-router-dom';
import { pageContents, hosts } from '../data';
import { Button } from '../components/Button';
import { Star, CheckCircle, XCircle, Zap, ArrowRight, AlertTriangle } from 'lucide-react';

export const Review: React.FC = () => {
  const location = useLocation();
  // Extract slug from path and remove any potential trailing slash
  const slug = location.pathname.replace(/^\/|\/$/g, '');
  
  const content = pageContents[slug];
  
  // Try to find the host. Assuming slug format "avis-{hostId}"
  const hostId = slug.replace('avis-', '');
  const hostData = hosts.find(h => h.id === hostId) || hosts[0];

  useEffect(() => {
    if (content) {
      document.title = content.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', content.metaDesc);
      }
    }
  }, [content]);

  if (!content) return <Navigate to="/" />;

  const isLws = hostData.id === 'lws';
  // Use the override link from content if available, otherwise use host's default link
  const finalCtaLink = content.ctaLink || hostData.ctaLink;

  return (
    <div className="bg-white pb-24">
        {/* Header / Verdict Express (Above the fold) */}
        <div className="bg-slate-50 border-b border-gray-200 pt-8 pb-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Breadcrumb */}
                <div className="text-xs text-gray-500 mb-4 flex items-center gap-2">
                    <Link to="/" className="hover:underline">Accueil</Link> <ArrowRight size={10}/> 
                    <Link to="/avis-hebergeur-web" className="hover:underline">Avis</Link> <ArrowRight size={10}/> 
                    <span className="text-gray-800 font-bold">{hostData.name}</span>
                </div>

                <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="flex-1">
                        <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">{content.h1}</h1>
                        
                        {/* Verdict Box */}
                        <div className={`p-6 rounded-xl border-l-4 shadow-sm bg-white ${isLws ? 'border-lws-accent' : 'border-gray-300'}`}>
                            <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                                <Zap className={isLws ? "text-lws-accent fill-current" : "text-gray-400"} size={20}/> 
                                Verdict Rapide
                            </h3>
                            <p className="text-gray-700 font-medium leading-relaxed mb-4">
                                {content.verdictShort}
                            </p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                <span>Note: <b className="text-gray-900">{hostData.score}/10</b></span>
                                <span>•</span>
                                <span>Mis à jour : <b className="text-gray-900">Mars 2026</b></span>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar CTA */}
                    <div className="w-full md:w-72 bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center sticky top-20 hidden md:block z-10">
                        <img src={hostData.logo} alt={hostData.name} className="h-12 mx-auto mb-4 object-contain" />
                        <div className="flex justify-center text-yellow-400 mb-2">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={20} fill={i < Math.round(hostData.score/2) ? "currentColor" : "none"} />
                            ))}
                        </div>
                        <div className="text-3xl font-black text-gray-900 mb-4">{hostData.price}</div>
                        <Button variant={isLws ? "lws-giant" : "primary"} onClick={() => window.open(finalCtaLink, '_blank')} fullWidth>
                            {content.ctaMain}
                        </Button>
                        {!isLws && (
                            <Link to="/avis-lws" className="block mt-4 text-xs text-gray-500 underline hover:text-lws">
                                Voir le test du N°1 (LWS)
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 py-12">
            
            {/* Pros / Cons */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
                <div className="bg-green-50/50 p-6 rounded-xl border border-green-100">
                    <h3 className="text-green-800 font-bold text-lg mb-4 flex items-center gap-2">
                        <CheckCircle size={20} className="fill-green-100 text-green-600"/> Les Plus
                    </h3>
                    <ul className="space-y-3">
                        {content.advantages?.map((adv, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                <span className="font-bold text-green-600">✓</span> {adv}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="bg-red-50/50 p-6 rounded-xl border border-red-100">
                    <h3 className="text-red-800 font-bold text-lg mb-4 flex items-center gap-2">
                        <XCircle size={20} className="fill-red-100 text-red-600"/> Les Moins
                    </h3>
                    <ul className="space-y-3">
                        {content.disadvantages?.map((dis, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                <span className="font-bold text-red-600">✗</span> {dis}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* In-Depth Text (Long Content) */}
            <div className="prose prose-blue prose-lg max-w-none text-gray-700 mb-12">
                {/* Introduction fallback if fullContent is missing, otherwise fullContent */}
                {content.fullContent ? (
                    <div dangerouslySetInnerHTML={{ __html: content.fullContent }} />
                ) : (
                    <>
                        <h3>Notre analyse détaillée</h3>
                        <p>{content.intro}</p>
                    </>
                )}
            </div>

            {/* Comparison Logic (Directif) */}
            {!isLws && (
                <div className="my-12 p-8 bg-slate-50 rounded-2xl border border-slate-200 shadow-inner">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-900">
                        <AlertTriangle className="text-orange-500" />
                        {hostData.name} ou LWS ?
                    </h3>
                    <p className="mb-6 text-gray-700 leading-relaxed">
                        Soyons directs : {hostData.name} est une solution correcte, mais pourquoi payer plus cher (ou avoir moins de service) ? 
                        <br/><br/>
                        <strong>LWS</strong> propose le support en France et des performances souvent supérieures pour un prix inférieur. 
                        Pour 80% des utilisateurs, le choix est vite vu.
                    </p>
                    <div className="flex gap-4 flex-col sm:flex-row">
                         <Button variant="secondary" onClick={() => window.open(hostData.ctaLink, '_blank')} className="opacity-80">
                            Voir {hostData.name} quand même
                        </Button>
                        <Button variant="lws-giant" onClick={() => window.open('https://www.lws.fr', '_blank')}>
                            Choisir LWS (Recommandé)
                        </Button>
                    </div>
                </div>
            )}

            {/* Conclusion */}
            <div className="text-center border-t border-gray-100 pt-12">
                <h2 className="text-2xl font-black text-gray-900 mb-4">Conclusion de l'expert</h2>
                <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto">{content.conclusion}</p>
                <Button variant={isLws ? "lws-giant" : "primary"} onClick={() => window.open(finalCtaLink, '_blank')} className="px-12">
                    {content.ctaMain}
                </Button>
                <p className="text-xs text-gray-400 mt-4">Lien sécurisé & officiel</p>
            </div>
        </div>
    </div>
  );
};