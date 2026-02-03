import React, { useEffect } from 'react';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Monitor, Settings, Lock, Globe } from 'lucide-react';

export const BeginnerGuide: React.FC = () => {
  useEffect(() => {
    document.title = "Tutoriel : Créer un site WordPress de A à Z (Guide 2026)";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', "Guide étape par étape pour créer un site WordPress professionnel. Choix de l'hébergeur, installation, sécurisation et premiers réglages.");
    }
  }, []);

  return (
    <div className="bg-white pb-20">
       <section className="bg-indigo-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
            <span className="bg-indigo-800 text-indigo-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-indigo-700">Tutoriel Débutant</span>
            <h1 className="text-3xl md:text-5xl font-black text-white mb-6 mt-6 leading-tight">
                Comment créer un site WordPress professionnel en 2026 ?
            </h1>
            <p className="text-xl text-indigo-200 max-w-2xl mx-auto font-light">
                Pas besoin de savoir coder. Suivez ce guide étape par étape pour lancer votre site en moins de 30 minutes avec les bons outils.
            </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-16">
        
        {/* Intro Box */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-12 rounded-r-lg">
            <h3 className="font-bold text-yellow-800 text-lg mb-2">Ce que vous allez apprendre :</h3>
            <ul className="grid md:grid-cols-2 gap-2 text-yellow-900/80">
                <li className="flex items-center gap-2"><Check size={16}/> Choisir le bon nom de domaine</li>
                <li className="flex items-center gap-2"><Check size={16}/> Installer WordPress en 1 clic</li>
                <li className="flex items-center gap-2"><Check size={16}/> Activer le cadenas HTTPS</li>
                <li className="flex items-center gap-2"><Check size={16}/> Les 5 réglages vitaux post-install</li>
            </ul>
        </div>

        <div className="space-y-16">

            {/* STEP 1 */}
            <div className="relative pl-8 md:pl-0">
                <div className="md:absolute md:-left-16 md:top-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg mb-4 md:mb-0">1</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Le Nom de Domaine et l'Hébergement</h2>
                <div className="prose prose-lg text-gray-700 max-w-none">
                    <p>
                        Tout commence ici. Ne séparez pas les deux ! Prendre le domaine chez le même prestataire que l'hébergement simplifie la configuration DNS (le lien technique entre le nom et le serveur).
                    </p>
                    <h3>Comment bien choisir son nom ?</h3>
                    <ul>
                        <li><strong>Extension :</strong> Privilégiez le <code>.fr</code> si vous ciblez la France (rassurant, SEO local) ou le <code>.com</code> pour l'international. Évitez les extensions exotiques (.biz, .info) qui font spam.</li>
                        <li><strong>Simplicité :</strong> Évitez les tirets multiples. <code>mon-super-site-web-de-plomberie.fr</code> est une mauvaise idée. <code>plomberie-dupont.fr</code> est mieux.</li>
                    </ul>
                    
                    <div className="bg-gray-100 p-6 rounded-xl border border-gray-200 my-6">
                        <h4 className="font-bold text-gray-900 mb-2">💡 La recommandation de l'expert</h4>
                        <p className="text-sm mb-4">
                            Pour ce tutoriel, nous utilisons <strong>LWS</strong>. Pourquoi ? Parce qu'ils offrent le nom de domaine la première année et que leur panneau installe WordPress automatiquement. C'est le plus simple pour débuter.
                        </p>
                        <Button variant="lws-giant" onClick={() => window.open('https://www.lws.fr', '_blank')} className="text-sm py-2 px-4">
                            Voir l'offre LWS Perso (-50%)
                        </Button>
                    </div>
                </div>
            </div>

            {/* STEP 2 */}
            <div className="relative pl-8 md:pl-0">
                 <div className="md:absolute md:-left-16 md:top-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg mb-4 md:mb-0">2</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">L'Installation de WordPress</h2>
                <div className="prose prose-lg text-gray-700 max-w-none">
                    <p>
                        Oubliez les tutoriels de 2010 qui vous demandent de télécharger un fichier ZIP et d'utiliser FileZilla. En 2026, tout se fait via l'auto-installeur.
                    </p>
                    <ol>
                        <li>Connectez-vous à votre espace client LWS.</li>
                        <li>Allez dans le panneau de gestion de votre domaine.</li>
                        <li>Cherchez le bouton <strong>"Auto-Installeur"</strong> ou "CMS".</li>
                        <li>Sélectionnez <strong>WordPress</strong>.</li>
                        <li>Choisissez un mot de passe <strong>très complexe</strong> (généré aléatoirement). C'est la porte d'entrée de votre business.</li>
                    </ol>
                    <p className="bg-red-50 p-4 border-l-4 border-red-500 text-red-900 text-sm font-medium">
                        Attention : Ne choisissez pas "admin" comme nom d'utilisateur. C'est le premier login testé par les pirates. Utilisez votre prénom ou un pseudo unique.
                    </p>
                </div>
            </div>

            {/* STEP 3 */}
            <div className="relative pl-8 md:pl-0">
                 <div className="md:absolute md:-left-16 md:top-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg mb-4 md:mb-0">3</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Sécurisation HTTPS (Le cadenas vert)</h2>
                <div className="prose prose-lg text-gray-700 max-w-none">
                    <p>
                        Google pénalise les sites "Non sécurisés". Vous devez activer le SSL.
                    </p>
                    <ul>
                        <li>Chez LWS, le SSL Let's Encrypt est activé par défaut sous 1h après l'achat.</li>
                        <li>Vérifiez dans le panneau que l'option "Forcer HTTPS" est cochée.</li>
                        <li>Sur votre site WordPress, installez l'extension <strong>Really Simple SSL</strong> si le cadenas ne s'affiche pas tout de suite.</li>
                    </ul>
                </div>
            </div>

            {/* STEP 4 */}
            <div className="relative pl-8 md:pl-0">
                 <div className="md:absolute md:-left-16 md:top-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg mb-4 md:mb-0">4</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Les 3 Réglages Indispensables</h2>
                <div className="prose prose-lg text-gray-700 max-w-none">
                    <p>Avant d'écrire votre premier article, faites ceci :</p>
                    
                    <h4>A. Les Permaliens (Structure d'URL)</h4>
                    <p>Par défaut, WordPress crée des URL moches type <code>monsite.com/?p=123</code>. C'est mauvais pour le SEO.</p>
                    <p>Allez dans <em>Réglages > Permaliens</em> et cochez <strong>"Titre de la publication"</strong>. Vos URL seront <code>monsite.com/mon-article</code>.</p>

                    <h4>B. La Visibilité Moteurs de Recherche</h4>
                    <p>Allez dans <em>Réglages > Lecture</em>. Assurez-vous que la case "Demander aux moteurs de recherche de ne pas indexer ce site" est <strong>DÉCOCHÉE</strong>. Sinon, vous n'apparaîtrez jamais sur Google.</p>

                    <h4>C. Les Mises à jour Auto</h4>
                    <p>Dans <em>Tableau de bord > Mises à jour</em>, activez les mises à jour automatiques pour les versions majeures de WordPress et pour les extensions. La sécurité avant tout.</p>
                </div>
            </div>

        </div>

        <div className="mt-20 bg-slate-900 rounded-2xl p-8 md:p-12 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
                <Globe className="mx-auto mb-4 text-green-400" size={48} />
                <h3 className="text-3xl font-bold mb-4">Prêt à vous lancer ?</h3>
                <p className="text-slate-300 mb-8 max-w-lg mx-auto text-lg">
                    Ne perdez pas des heures à comparer. L'offre <strong>LWS Perso</strong> contient tout ce que nous venons de voir (Domaine, SSL, Auto-install) pour moins de 2€/mois.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Button variant="lws-giant" onClick={() => window.open('https://www.lws.fr', '_blank')}>
                        Je lance mon site maintenant
                    </Button>
                </div>
                <p className="text-xs text-slate-500 mt-4">Garantie satisfait ou remboursé 30 jours</p>
            </div>
        </div>
      </div>
    </div>
  );
};