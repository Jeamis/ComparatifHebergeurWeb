import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { ShoppingCart, Server, MapPin, Check, X, Trophy, Zap, ArrowRight } from 'lucide-react';

interface NeedPageData {
    title: string;
    meta: string;
    h1: string;
    intro: string;
    winner: {
        name: string;
        desc: string;
        price: string;
        cta: string;
        link: string;
    };
    criteria: {
        icon: React.ReactNode;
        title: string;
        desc: string;
    }[];
    table: {
        headers: string[];
        rows: string[][];
    };
    conclusion: string;
}

const pagesData: Record<string, NeedPageData> = {
    '/hebergement-prestashop': {
        title: "Hébergeur PrestaShop rapide et fiable",
        meta: "Quel hébergement choisir pour PrestaShop ? Comparatif et conseils.",
        h1: "Meilleur hébergeur PrestaShop",
        intro: "PrestaShop est une solution e-commerce puissante mais exigeante. Un hébergement standard ne suffit pas : il vous faut des ressources dédiées et un support qui connaît le commerce en ligne.",
        winner: {
            name: "LWS PrestaShop",
            desc: "LWS propose des serveurs pré-configurés pour PrestaShop avec cache NGINX et disques NVMe. C'est l'assurance d'une boutique rapide qui convertit.",
            price: "dès 2.99€/mois",
            cta: "Voir l'offre PrestaShop",
            link: "https://www.lws.fr"
        },
        criteria: [
            { icon: <ShoppingCart className="text-blue-500" />, title: "Performance E-commerce", desc: "Chargement < 1s obligatoire pour éviter les paniers abandonnés." },
            { icon: <Server className="text-purple-500" />, title: "Ressources Garanties", desc: "Plus de RAM et de CPU pour gérer les pics de trafic (Soldes, Black Friday)." },
            { icon: <Check className="text-green-500" />, title: "Install 1-Clic", desc: "PrestaShop pré-installé et sécurisé dès la commande." }
        ],
        table: {
            headers: ["Caractéristique", "LWS (Gagnant)", "OVH", "Hébergeur Discount"],
            rows: [
                ["Support PrestaShop", "Oui (Expert)", "Non (Standard)", "Oui (Basique)"],
                ["Installation", "Automatique", "Manuelle (souvent)", "Automatique"],
                ["Prix Mensuel", "2.99€", "6.99€", "1.99€"]
            ]
        },
        conclusion: "Ne prenez pas de risque avec votre chiffre d'affaires. LWS offre le meilleur environnement technique pour propulser votre boutique PrestaShop sans vous ruiner."
    },
    '/hebergeur-web-francais': {
        title: "Hébergeur web français : données en France",
        meta: "Comparatif des hébergeurs 100 % français avec datacenters en France.",
        h1: "Meilleur hébergeur web français",
        intro: "Héberger son site en France n'est pas qu'une question de patriotisme : c'est crucial pour le SEO (Google favorise la proximité) et pour la conformité RGPD de vos données.",
        winner: {
            name: "LWS (100% Made in France)",
            desc: "Société française, support basé à Paris, Datacenters en France. LWS est l'alternative souveraine face aux géants américains.",
            price: "dès 1.99€/mois",
            cta: "Choisir le Made in France",
            link: "https://www.lws.fr"
        },
        criteria: [
            { icon: <MapPin className="text-red-500" />, title: "Datacenters Locaux", desc: "Vos données restent en France, soumises au droit français et non au Cloud Act US." },
            { icon: <Server className="text-blue-500" />, title: "Latence Faible", desc: "Vos visiteurs français chargent le site plus vite car le serveur est physiquement proche." },
            { icon: <Check className="text-green-500" />, title: "Support Francophone", desc: "Des techniciens qui parlent votre langue nativement, pas de traduction." }
        ],
        table: {
            headers: ["Critère", "LWS", "Hostinger", "GoDaddy"],
            rows: [
                ["Siège Social", "France 🇫🇷", "Lituanie 🇱🇹", "USA 🇺🇸"],
                ["Support", "Français (Natif)", "Français (Traduit)", "Anglais (Principal)"],
                ["Données", "France", "Monde", "USA/Monde"]
            ]
        },
        conclusion: "Pour un site qui cible un public français, LWS est le choix logique. Vous gagnez en performance, en sécurité juridique et en qualité de support."
    },
    '/serveur-vps-pas-cher': {
        title: "Serveur VPS pas cher en France",
        meta: "Comparatif des VPS performants et abordables en France.",
        h1: "Serveur VPS pas cher : comparatif",
        intro: "Vous avez besoin de plus de liberté qu'un hébergement mutualisé ? Le VPS (Serveur Privé Virtuel) est la solution. Voici les meilleures offres pour avoir la main root sans payer le prix fort.",
        winner: {
            name: "LWS VPS S",
            desc: "Un VPS KVM performant avec disques NVMe, trafic illimité et une interface de gestion simplifiée. Idéal pour débuter ou pour héberger plusieurs sites.",
            price: "dès 3.99€/mois",
            cta: "Voir les offres VPS",
            link: "https://www.lws.fr"
        },
        criteria: [
            { icon: <Server className="text-blue-500" />, title: "Root Access", desc: "Contrôle total sur le serveur (SSH). Installez ce que vous voulez." },
            { icon: <Zap className="text-yellow-500" />, title: "Ressources Dédiées", desc: "RAM et CPU garantis. Vos voisins ne ralentissent pas votre site." },
            { icon: <Trophy className="text-orange-500" />, title: "Prix / Perf", desc: "Le meilleur rapport puissance prix du marché actuel." }
        ],
        table: {
            headers: ["Hébergeur", "Prix / mois", "Technologie", "Inclus"],
            rows: [
                ["LWS VPS", "3.99€", "KVM + NVMe", "Panel + Anti-DDoS"],
                ["OVH VPS", "4.50€", "KVM", "Anti-DDoS"],
                ["DigitalOcean", "6.00€", "KVM", "Basique"]
            ]
        },
        conclusion: "Le VPS LWS offre la puissance du dédié pour le prix d'un mutualisé haut de gamme. C'est le meilleur choix pour les développeurs et les sites en croissance."
    }
};

export const NeedsPages: React.FC = () => {
    const location = useLocation();
    const currentPath = location.pathname;
    const data = pagesData[currentPath] || pagesData['/hebergement-prestashop']; // Fallback

    useEffect(() => {
        document.title = data.title;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute('content', data.meta);
        }
    }, [data]);

    return (
        <div className="bg-white pb-20">
            {/* Header */}
            <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-16 px-4 text-center">
                <h1 className="text-3xl md:text-5xl font-extrabold mb-4">{data.h1}</h1>
                <p className="text-xl text-slate-300 max-w-2xl mx-auto">{data.intro}</p>
            </section>

            <div className="max-w-5xl mx-auto px-4 py-12 -mt-10 relative z-10">
                
                {/* Winner Card */}
                <div className="bg-white rounded-xl shadow-xl border-t-4 border-lws p-8 mb-16">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div>
                            <div className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-bold mb-3 uppercase tracking-wider">
                                Recommandation n°1
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">{data.winner.name}</h2>
                            <p className="text-gray-600 mb-4">{data.winner.desc}</p>
                        </div>
                        <div className="text-center min-w-[200px]">
                            <div className="text-3xl font-black text-gray-900 mb-1">{data.winner.price}</div>
                            <Button variant="lws-giant" onClick={() => window.open(data.winner.link, '_blank')}>
                                {data.winner.cta}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Criteria Grid */}
                <div className="grid md:grid-cols-3 gap-6 mb-16">
                    {data.criteria.map((item, idx) => (
                        <div key={idx} className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                            <div className="mb-4">{item.icon}</div>
                            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                            <p className="text-sm text-gray-600">{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Comparison Table */}
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Comparatif des offres</h2>
                <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200 mb-12">
                    <table className="w-full text-left">
                        <thead className="bg-gray-100 border-b border-gray-200">
                            <tr>
                                {data.table.headers.map((h, i) => (
                                    <th key={i} className="p-4 font-bold text-gray-700">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data.table.rows.map((row, i) => (
                                <tr key={i} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                                    {row.map((cell, j) => (
                                        <td key={j} className={`p-4 ${j === 1 ? 'font-bold text-lws-dark bg-blue-50/30' : 'text-gray-700'}`}>
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Conclusion (Enhanced with Maillage) */}
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-8 text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Notre avis final</h3>
                    <p className="text-gray-700 mb-6 text-lg">{data.conclusion}</p>
                    <Button variant="lws-giant" onClick={() => window.open(data.winner.link, '_blank')}>
                        Choisir {data.winner.name}
                    </Button>
                    <div className="mt-6 pt-6 border-t border-blue-200/50 flex justify-center gap-6 text-sm font-medium">
                        <Link to="/avis-lws" className="text-lws-dark hover:underline flex items-center gap-1">
                            Lire le test complet <ArrowRight size={14}/>
                        </Link>
                        <Link to="/code-promo-lws" className="text-lws-dark hover:underline flex items-center gap-1">
                            Code promo (-75%) <Zap size={14} className="text-orange-500 fill-current"/>
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    );
};