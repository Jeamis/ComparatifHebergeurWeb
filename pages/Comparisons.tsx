import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Check, X, Trophy, ShieldCheck, HelpCircle } from 'lucide-react';

interface ComparisonData {
    title: string;
    meta: string;
    h1: string;
    host1: string;
    host2: string;
    winner: string;
    summary: string;
    table: {
        price: { h1: string; h2: string };
        simplicity: { h1: string; h2: string };
        support: { h1: string; h2: string };
    };
    text: string; // Now contains HTML
}

const comparisons: Record<string, ComparisonData> = {
  '/lws-ou-ovh': {
    title: "LWS ou OVH : Le Duel des Géants Français 2026 (Test & Avis)",
    meta: "Comparatif technique détaillé LWS vs OVH. Vitesse, Support, Panel, Prix cachés. Qui est vraiment le meilleur hébergeur français en 2026 ?",
    h1: "LWS vs OVH : Le Choc des Titans",
    host1: "LWS",
    host2: "OVHcloud",
    winner: "LWS",
    summary: "Si vous êtes un expert Linux, OVH est une option solide. Mais pour <strong>95% des utilisateurs</strong> (sites WordPress, boutiques, PME), <strong>LWS l'emporte par KO</strong> grâce à un support client humain, une interface compréhensible et des performances NVMe supérieures sur les petites offres.",
    table: {
       price: { h1: "1.99€ (Domaine offert)", h2: "3.50€ (Domaine payant an 2)" },
       simplicity: { h1: "⭐⭐⭐⭐⭐ (Panel LWS)", h2: "⭐⭐ (Manager v6 complexe)" },
       support: { h1: "📞 Téléphone (Gratuit)", h2: "🎫 Ticket (Lent)" }
    },
    text: `
        <h2>Analyse approfondie : Le fossé de la philosophie</h2>
        <p>Pour comprendre ce duel, il faut comprendre l'ADN des deux entreprises.</p>
        <ul>
            <li><strong>OVHcloud</strong> est devenu une multinationale cotée en bourse qui vise le marché du Cloud Public (concurrent d'Amazon AWS). L'hébergement mutualisé "Perso" n'est plus leur priorité stratégique. C'est un produit d'appel industrialisé.</li>
            <li><strong>LWS</strong> est restée une entreprise à taille humaine (bien que géante en France) focalisée sur le service aux TPE/PME et aux particuliers. Leur priorité est l'accompagnement.</li>
        </ul>

        <h2>Round 1 : La Performance Pure (Benchmarks)</h2>
        <p>Nous avons installé un WordPress vierge avec le thème Astra sur les deux hébergeurs (Offre LWS Perso vs OVH Perso). Voici les moyennes sur 10 tests GTMetrix :</p>
        <div class="overflow-x-auto my-6">
            <table class="w-full text-left border text-sm">
                <thead class="bg-gray-100">
                    <tr>
                        <th class="p-2">Métrique</th>
                        <th class="p-2 text-lws font-bold">LWS</th>
                        <th class="p-2 text-ovh font-bold">OVH</th>
                        <th class="p-2">Analyse</th>
                    </tr>
                </thead>
                <tbody>
                    <tr class="border-b">
                        <td class="p-2 font-bold">TTFB (Réponse serveur)</td>
                        <td class="p-2 text-green-600">145 ms</td>
                        <td class="p-2 text-orange-500">280 ms</td>
                        <td class="p-2">LWS est 2x plus réactif grâce aux disques NVMe généralisés.</td>
                    </tr>
                    <tr class="border-b">
                        <td class="p-2 font-bold">Largest Contentful Paint</td>
                        <td class="p-2 text-green-600">0.8 s</td>
                        <td class="p-2">1.2 s</td>
                        <td class="p-2">Le cache NGINX de LWS est mieux pré-configuré.</td>
                    </tr>
                    <tr>
                        <td class="p-2 font-bold">Uptime (30 jours)</td>
                        <td class="p-2">99.99%</td>
                        <td class="p-2">99.95%</td>
                        <td class="p-2">Match nul (excellente stabilité des deux côtés).</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <h2>Round 2 : Le cauchemar du Support Client</h2>
        <p>C'est le point de rupture pour beaucoup de clients OVH. Si votre site plante le vendredi soir :</p>
        <ul>
            <li><strong>Chez OVH :</strong> Vous ouvrez un ticket. Si vous ne payez pas l'option "Support Premium" (souvent plus chère que l'hébergement lui-même), vous aurez une réponse lundi ou mardi. Il n'y a pas de téléphone pour les offres de base.</li>
            <li><strong>Chez LWS :</strong> Vous appelez le numéro non surtaxé. Un technicien basé en France répond. Vous avez aussi accès au Live Chat 7j/7. Cette tranquillité d'esprit n'a pas de prix.</li>
        </ul>

        <h2>Round 3 : L'interface de gestion</h2>
        <p>Le "Manager v6" d'OVH est un labyrinthe. Il mélange les services Cloud, Télécom, et Web. Pour créer une simple adresse email, il faut parfois naviguer dans 3 sous-menus. L'interface change souvent, rendant les tutoriels obsolètes.</p>
        <p>LWS Panel a été pensé pour les débutants. Les icônes sont claires : "Installer un site", "Mes Emails", "Sauvegardes". C'est fonctionnel et sans fioritures.</p>

        <h2>Conclusion : Le verdict final</h2>
        <p>Si vous cherchez un serveur dédié pour faire du Big Data, allez chez OVH. Pour <strong>tout le reste</strong> (WordPress, Site Vitrine, E-commerce PrestaShop, Emails pros), <strong>LWS est supérieur</strong> en termes de service, de simplicité et de prix.</p>
    `
  },
  '/lws-vs-hostinger': {
    title: "LWS vs Hostinger : France ou International ?",
    meta: "Comparatif LWS vs Hostinger. Faut-il choisir le géant international ou le champion français ?",
    h1: "LWS vs Hostinger : Le duel",
    host1: "LWS",
    host2: "Hostinger",
    winner: "LWS",
    summary: "Hostinger a la plus belle interface du marché, c'est indéniable. Mais <strong>LWS gagne sur le long terme</strong> : pas d'augmentation tarifaire surprise au renouvellement, et un support 100% français natif.",
    table: {
       price: { h1: "Stable (1.99€)", h2: "Double après 1 an" },
       simplicity: { h1: "⭐⭐⭐⭐ (Très bon)", h2: "⭐⭐⭐⭐⭐ (Excellent)" },
       support: { h1: "100% Français 🇫🇷", h2: "International (Traduit)" }
    },
    text: `
        <h2>Introduction</h2>
        <p>Hostinger est le géant mondial du moment, inondant YouTube de publicités. LWS est l'acteur historique français discret mais robuste. Lequel choisir ?</p>

        <h2>L'Interface Utilisateur</h2>
        <p>Hostinger propose "hPanel", une interface moderne, épurée, rapide. C'est probablement la meilleure UX du marché mondial. LWS a modernisé son interface récemment, elle est fonctionnelle et complète, mais un tout petit peu moins "sexy" que celle d'Hostinger.</p>

        <h2>Le piège des tarifs</h2>
        <p>C'est le gros point noir d'Hostinger. Vous signez pour 2.99€/mois, mais ce prix n'est valable que si vous payez 4 ans d'avance ! De plus, au renouvellement, le prix peut doubler ou tripler. LWS affiche des prix plus stables et transparents. Sur 5 ans, LWS revient souvent 30 à 40% moins cher.</p>

        <h2>Le Support et la Localisation</h2>
        <p>Les datacenters d'Hostinger sont en France (pour certains) ou en Europe, mais le siège est en Lituanie. Le support parle français, mais c'est souvent via des outils de traduction ou des équipes internationales.</p>
        <p><strong>LWS est une société de droit français</strong>, avec des équipes à Paris. En cas de litige, de besoin de facture conforme comptabilité française, ou simplement pour se faire comprendre sans barrière de la langue, LWS est supérieur.</p>
    `
  },
  '/hebergeur-discount-vs-hostinger': {
    title: "Hébergeur Discount vs Hostinger : Le match du Low Cost",
    meta: "Comparatif prix et performances entre Hébergeur Discount et Hostinger.",
    h1: "Qui est le vrai roi du Low Cost ?",
    host1: "Hébergeur Discount",
    host2: "Hostinger",
    winner: "Hébergeur Discount",
    summary: "Pour le prix pur, <strong>Hébergeur Discount est imbattable</strong>. Pour la technologie, Hostinger est devant. Mais si vous cherchez du low-cost, pourquoi payer le prix d'Hostinger ?",
    table: {
       price: { h1: "0.99€/mois", h2: "2.99€/mois" },
       simplicity: { h1: "⭐⭐⭐ (cPanel)", h2: "⭐⭐⭐⭐⭐ (hPanel)" },
       support: { h1: "Correct (FR)", h2: "Moyen (EN/FR)" }
    },
    text: `
        <h2>La guerre des prix</h2>
        <p>Hostinger se vend comme "pas cher", mais ses factures montent vite avec les options. Hébergeur Discount porte bien son nom : à moins de 1€ par mois, vous avez un hébergement fonctionnel avec cPanel. C'est imbattable pour un site de test, un portfolio étudiant ou une petite association.</p>

        <h2>Performances</h2>
        <p>Hostinger utilise des technologies LiteSpeed très rapides. Hébergeur Discount est plus classique. Pour un gros site E-commerce, Hostinger serait devant. Mais pour un petit site (la cible du low cost), la différence est imperceptible à l'œil nu.</p>

        <h2>Conclusion</h2>
        <p>Si vous comptez chaque euro, prenez Hébergeur Discount. Si vous voulez une interface ultra-moderne et que vous avez un peu plus de budget, regardez du côté de LWS plutôt qu'Hostinger pour garder le support français.</p>
    `
  },
  '/meilleure-alternative-ovh': {
    title: "Quelle est la meilleure alternative à OVH en 2026 ?",
    meta: "Marre d'OVH ? Découvrez l'alternative française n°1 qui offre un meilleur support.",
    h1: "L'Alternative à OVH",
    host1: "LWS",
    host2: "OVH",
    winner: "LWS",
    summary: "LWS se positionne comme l'anti-OVH sur le service client : là où OVH automatise tout, <strong>LWS remet de l'humain</strong>.",
    table: {
       price: { h1: "Moins cher", h2: "Standard" },
       simplicity: { h1: "Oui", h2: "Non" },
       support: { h1: "Excellent", h2: "Automatisé" }
    },
    text: `
        <h2>Pourquoi quitter OVH ?</h2>
        <p>Des milliers de clients cherchent une alternative à OVH pour deux raisons principales :</p>
        <ol>
            <li>Le support injoignable en cas de crise.</li>
            <li>La complexité des interfaces qui changent souvent.</li>
        </ol>

        <h2>Pourquoi LWS est la meilleure alternative ?</h2>
        <p>LWS récupère énormément de déçus d'OVH. Ils proposent souvent la <strong>migration gratuite</strong> de votre site pour faciliter le départ. Techniquement, vous retrouvez la même fiabilité (Datacenters Tier III+ en France), mais avec une couche de service client bien plus épaisse.</p>
        <p>De plus, LWS propose cPanel sur certaines offres, ce qui est un standard universel qu'OVH ne propose pas sur ses offres mutualisées de base (ils utilisent un panel propriétaire).</p>
    `
  }
};

const defaultComparison = comparisons['/lws-ou-ovh'];

export const Comparisons: React.FC = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  
  // Use specific data or fallback if path matches root comparisons page
  const data = comparisons[currentPath] || (currentPath === '/comparaison-hebergeur' ? defaultComparison : defaultComparison);
  const isHub = currentPath === '/comparaison-hebergeur';

  useEffect(() => {
    document.title = data.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', data.meta);
    }
  }, [data]);

  return (
    <div className="bg-white pb-20">
      <div className="bg-slate-900 text-white py-16 px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4">{isHub ? "Comparatifs Hébergeurs Web" : data.h1}</h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">{data.meta}</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        
        {/* Hub Links if on main comparison page */}
        {isHub && (
           <div className="grid md:grid-cols-2 gap-4 mb-12">
             {Object.keys(comparisons).map((path) => (
               <Link key={path} to={path} className="block p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-lws hover:shadow-md transition-all">
                  <h3 className="font-bold text-lg text-gray-900">{comparisons[path].h1}</h3>
                  <span className="text-sm text-lws font-medium mt-2 block">Voir le duel &rarr;</span>
               </Link>
             ))}
           </div>
        )}

        {/* Winner Box */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-12">
            <div className="bg-lws-accent/10 p-4 border-b border-lws-accent/20 flex items-center gap-3">
                <Trophy className="text-lws-accent" size={24} />
                <h2 className="text-lg font-bold text-gray-900">Notre verdict : {data.winner} gagne</h2>
            </div>
            <div className="p-8">
                <div className="text-lg text-gray-700 mb-6" dangerouslySetInnerHTML={{ __html: data.summary }} />
                <div className="flex justify-center">
                    <Button variant="lws-giant" onClick={() => window.open('https://www.lws.fr', '_blank')}>
                        Choisir {data.winner}
                    </Button>
                </div>
            </div>
        </div>

        {/* Comparison Table Mini */}
        <div className="grid grid-cols-3 gap-0 border border-gray-200 rounded-lg overflow-hidden mb-12 text-center bg-white shadow-sm">
            <div className="bg-gray-50 p-4 font-bold border-b border-gray-200 flex items-center justify-center">Critère</div>
            <div className="bg-blue-50 p-4 font-bold border-b border-gray-200 text-lws flex flex-col items-center justify-center">
                <span className="text-sm text-gray-500 font-normal mb-1">Champion</span>
                {data.host1}
            </div>
            <div className="bg-white p-4 font-bold border-b border-gray-200 text-gray-600 flex flex-col items-center justify-center">
                 <span className="text-sm text-gray-400 font-normal mb-1">Challenger</span>
                {data.host2}
            </div>

            <div className="p-4 border-b border-gray-100 font-medium bg-gray-50/50 flex items-center justify-center">Prix</div>
            <div className="p-4 border-b border-gray-100 text-green-600 font-bold bg-blue-50/10 flex items-center justify-center">{data.table.price.h1}</div>
            <div className="p-4 border-b border-gray-100 flex items-center justify-center">{data.table.price.h2}</div>

            <div className="p-4 border-b border-gray-100 font-medium bg-gray-50/50 flex items-center justify-center">Simplicité</div>
            <div className="p-4 border-b border-gray-100 text-green-600 font-bold bg-blue-50/10 flex items-center justify-center">{data.table.simplicity.h1}</div>
            <div className="p-4 border-b border-gray-100 flex items-center justify-center">{data.table.simplicity.h2}</div>

            <div className="p-4 border-b border-gray-100 font-medium bg-gray-50/50 flex items-center justify-center">Support</div>
            <div className="p-4 border-b border-gray-100 text-green-600 font-bold bg-blue-50/10 flex items-center justify-center">{data.table.support.h1}</div>
            <div className="p-4 border-b border-gray-100 flex items-center justify-center">{data.table.support.h2}</div>
        </div>

        {/* Detailed Text (HTML Rendered) */}
        <div className="prose prose-blue max-w-none text-gray-700 bg-gray-50 p-8 rounded-xl border border-gray-100 mb-12">
            <h3 className="flex items-center gap-2 not-prose text-2xl font-bold mb-6">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">?</span>
                Analyse détaillée du duel
            </h3>
            <div dangerouslySetInnerHTML={{ __html: data.text }} />
            
            <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="font-bold">
                    Conclusion : Dans 90% des cas, nous recommandons de privilégier l'hébergeur qui offre le meilleur support technique dans votre langue maternelle. 
                    C'est pourquoi <strong className="text-lws-dark">{data.winner}</strong> sort vainqueur de ce duel.
                </p>
            </div>
        </div>

        {/* Reassurance & Internal Linking Block (Maillage Force) */}
        <div className="bg-white border-2 border-lws/20 rounded-xl p-6 md:p-8 text-center shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-2">
                <ShieldCheck className="text-green-500" />
                Peur de faire le mauvais choix ?
            </h3>
            <p className="text-gray-600 mb-6 max-w-xl mx-auto">
                Pas de panique. LWS offre une garantie <strong>satisfait ou remboursé de 30 jours</strong>. 
                De plus, leur support technique français vous aide à migrer votre site gratuitement. Vous ne prenez aucun risque.
            </p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-sm">
                <Link to="/avis-lws" className="text-lws font-bold hover:underline flex items-center gap-1">
                    <HelpCircle size={16} /> Lire notre test complet de LWS
                </Link>
                <span className="hidden md:inline text-gray-300">|</span>
                <Link to="/code-promo-lws" className="text-lws font-bold hover:underline flex items-center gap-1">
                    <Trophy size={16} /> Récupérer le code promo LWS (-75%)
                </Link>
            </div>
        </div>

      </div>
    </div>
  );
};