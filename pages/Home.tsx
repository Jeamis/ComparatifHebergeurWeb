import React from 'react';
import { Link } from 'react-router-dom';
import { ComparisonTable } from '../components/ComparisonTable';
import { Button } from '../components/Button';
import { CheckCircle, ArrowDown, Zap, Shield, Headphones, Award, HelpCircle, ChevronDown, Check } from 'lucide-react';

export const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = React.useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
        q: "Quel est le meilleur hébergeur web en 2026 ?",
        a: "Après nos tests, LWS est le grand gagnant pour 2026. Il offre le meilleur équilibre entre prix (dès 1.99€), performance et support en français. Pour les experts techniques, OVH reste une option, mais LWS est supérieur pour 90% des utilisateurs."
    },
    {
        q: "Est-ce que le 'pas cher' est risqué ?",
        a: "Pas toujours. Hébergeur Discount et LWS proposent des prix très bas grâce à l'automatisation. Cependant, évitez les hébergeurs 'gratuits' qui sont souvent lents et peu sécurisés."
    },
    {
        q: "Puis-je installer WordPress facilement ?",
        a: "Oui ! Tous les hébergeurs de notre classement (LWS, Hostinger, O2Switch) proposent l'installation de WordPress en 1 clic. Vous n'avez besoin d'aucune compétence technique."
    },
    {
        q: "Le support client est-il vraiment important ?",
        a: "C'est le critère n°1. En cas de panne ou de bug sur votre site, avoir un technicien qui parle français et répond en moins d'une heure (comme chez LWS) sauve votre business."
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - COPYWRITING ALLEGE */}
      <section className="relative bg-gradient-to-b from-slate-900 to-slate-800 text-white pt-24 pb-32 px-4 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-500/30 text-green-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-8 animate-fade-in-up">
            <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
            Comparatif mis à jour : Mars 2026
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
             Arrêtez de chercher.<br/>
             Voici le <span className="text-lws-accent underline decoration-4 decoration-lws-accent/30 underline-offset-8">meilleur hébergeur</span>.
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
            Nous avons testé 15 hébergeurs pour vous.
            <br className="hidden md:block" />
            Verdict : <strong>LWS</strong> est le n°1 incontesté pour 90% des projets.
            <br/>
            <span className="text-white opacity-90">Simple, ultra-rapide et support 100% français.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md mx-auto">
            <Button variant="lws-giant" onClick={() => window.open('https://www.lws.fr', '_blank')} fullWidth className="shadow-[0_0_30px_rgba(255,153,0,0.4)]">
              Voir l'offre LWS (recommandé)
            </Button>
            <p className="text-xs text-slate-500 mt-2 sm:mt-0 sm:absolute sm:-bottom-8">Satisfait ou remboursé 30 jours</p>
          </div>
        </div>
      </section>

      {/* Trust Elements - AUTHORITY */}
      <section className="bg-white border-b border-gray-100 py-6">
         <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 font-bold text-gray-500"><Check size={18}/> 15 Hébergeurs Testés</div>
            <div className="flex items-center gap-2 font-bold text-gray-500"><Check size={18}/> Indépendance Totale</div>
            <div className="flex items-center gap-2 font-bold text-gray-500"><Check size={18}/> Support Vérifié</div>
         </div>
      </section>

      {/* The Verdict Section (Machine à conversion) */}
      <section className="py-16 px-4 max-w-6xl mx-auto -mt-4">
        <div className="bg-white rounded-3xl p-1 shadow-2xl border-4 border-lws/10 overflow-hidden relative">
            <div className="absolute top-0 right-0 bg-lws text-white font-bold px-6 py-2 rounded-bl-xl z-10 shadow-md">
                N°1 du Classement
            </div>
            <div className="bg-white p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1 space-y-6">
                        <h2 className="text-3xl font-extrabold text-gray-900">
                            Pourquoi LWS est notre hébergeur n°1 ?
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            LWS combine exactement ce que recherchent 80 % des créateurs de sites :
                        </p>
                        <ul className="space-y-2 text-gray-600 font-medium">
                            <li className="flex items-center gap-2"><CheckCircle size={18} className="text-green-500"/> Une interface simple</li>
                            <li className="flex items-center gap-2"><CheckCircle size={18} className="text-green-500"/> Un support client en français</li>
                            <li className="flex items-center gap-2"><CheckCircle size={18} className="text-green-500"/> Des performances solides</li>
                            <li className="flex items-center gap-2"><CheckCircle size={18} className="text-green-500"/> Des offres adaptées aux débutants comme aux professionnels</li>
                        </ul>
                        <p className="text-lg text-gray-600 leading-relaxed font-bold">
                             C’est pour cette raison que LWS est notre recommandation par défaut.
                        </p>
                        
                        {/* Internal Linking Contextual */}
                        <div className="text-sm text-gray-500 space-y-1">
                            <p>
                                En savoir plus : <Link to="/avis-lws" className="text-blue-600 underline hover:text-blue-800">Lire notre avis complet sur LWS</Link>.
                            </p>
                            <p>
                                Déjà décidé ? <Link to="/code-promo-lws" className="text-blue-600 underline hover:text-blue-800">Utiliser notre code promo exclusif</Link>.
                            </p>
                        </div>

                        <div className="pt-2">
                             <Button variant="lws-giant" onClick={() => window.open('https://www.lws.fr', '_blank')}>
                                Voir l'offre LWS
                            </Button>
                        </div>
                    </div>
                    {/* Visual Graphic */}
                    <div className="w-full md:w-5/12">
                         <div className="space-y-4">
                             <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                 <div className="bg-green-100 p-2 rounded-full text-green-600"><Zap size={20}/></div>
                                 <div>
                                     <div className="font-bold text-gray-900">Vitesse Chargement</div>
                                     <div className="text-sm text-gray-500">Moins de 1 seconde</div>
                                 </div>
                             </div>
                             <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                 <div className="bg-blue-100 p-2 rounded-full text-blue-600"><Headphones size={20}/></div>
                                 <div>
                                     <div className="font-bold text-gray-900">Support Client</div>
                                     <div className="text-sm text-gray-500">Basé en France (7j/7)</div>
                                 </div>
                             </div>
                             <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                 <div className="bg-purple-100 p-2 rounded-full text-purple-600"><Shield size={20}/></div>
                                 <div>
                                     <div className="font-bold text-gray-900">Sécurité</div>
                                     <div className="text-sm text-gray-500">Anti-DDoS Pro inclus</div>
                                 </div>
                             </div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Comparison Table Section */}
      <section id="classement" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-gray-900">Comparatif Hébergeurs Web 2026</h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                Nous avons testé la vitesse, le support et les prix réels. Voici le classement définitif.
            </p>
        </div>
        <div className="mb-12">
            <ComparisonTable />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-20 px-4 border-t border-gray-200">
        <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900">Questions Fréquentes</h2>
            </div>
            
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden transition-all duration-200">
                        <button 
                            onClick={() => toggleFaq(index)}
                            className="w-full flex items-center justify-between p-5 text-left font-bold text-gray-800 hover:bg-gray-50"
                        >
                            {faq.q}
                            <ChevronDown 
                                size={20} 
                                className={`transform transition-transform duration-200 text-gray-400 ${openFaq === index ? 'rotate-180' : ''}`} 
                            />
                        </button>
                        {openFaq === index && (
                            <div className="p-5 pt-0 text-gray-600 border-t border-gray-100 leading-relaxed bg-gray-50/50">
                                {faq.a}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
};