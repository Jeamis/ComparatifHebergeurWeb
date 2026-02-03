import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { BookOpen, Server, Shield, Cpu, HelpCircle, CheckCircle, ArrowRight, Zap, Database, Globe, Lock } from 'lucide-react';

interface GuideData {
    title: string;
    meta: string;
    h1: string;
    intro: string;
    sections: {
        title: string;
        content: React.ReactNode; 
    }[];
}

const guides: Record<string, GuideData> = {
    '/guide-hebergement-web': {
        title: "Le Guide Ultime de l'Hébergement Web (2026) : De A à Z",
        meta: "Tout comprendre sur l'hébergement web : DNS, Serveurs, Protocoles, Base de données. Le guide technique complet pour les débutants et intermédiaires.",
        h1: "L'Encyclopédie de l'Hébergement Web",
        intro: "Bienvenue dans le guide le plus complet du web francophone. Nous n'allons pas seulement effleurer la surface. Nous allons disséquer l'infrastructure invisible qui fait tourner internet. De la résolution DNS à la compilation PHP, en passant par les certificats SSL et les types de stockage NVMe.",
        sections: [
            {
                title: "Chapitre 1 : L'Infrastructure Physique (Le Hardware)",
                content: (
                    <div className="space-y-6">
                        <p>Avant de parler de code, parlons de métal. Un hébergement web, c'est avant tout un ordinateur (serveur) connecté 24h/24 à internet via des câbles en fibre optique sous-marins ou terrestres. Mais ce n'est pas un ordinateur comme le vôtre.</p>
                        
                        <h4 className="font-bold text-lg mt-4">1.1 Le Datacenter (Centre de données)</h4>
                        <p>Les serveurs sont stockés dans des bunkers sécurisés. En 2026, un datacenter moderne (Tier III ou Tier IV) doit respecter ces normes :</p>
                        <ul className="list-disc pl-5 space-y-2 mb-4">
                            <li><strong>Redondance électrique (2N+1) :</strong> Si EDF coupe le courant, des batteries (UPS) prennent le relais instantanément, suivies par des groupes électrogènes diesel capables de tenir 72h.</li>
                            <li><strong>Refroidissement (Cooling) :</strong> Les serveurs chauffent. L'utilisation du "Free Cooling" (utiliser l'air extérieur) ou du "Water Cooling" (refroidissement liquide) est standard pour l'efficacité énergétique (PUE &lt; 1.2).</li>
                            <li><strong>Connectivité (Backbone) :</strong> Le datacenter est relié à internet par plusieurs fournisseurs (Transit IP) comme Telia, Cogent ou Level3, avec des débits de plusieurs Térabits/seconde.</li>
                        </ul>

                        <h4 className="font-bold text-lg mt-4">1.2 Le Serveur (La bête de course)</h4>
                        <p>Oubliez votre processeur Intel i5. Les serveurs web utilisent des architectures spécifiques :</p>
                        <div className="overflow-x-auto mt-4 mb-4">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-gray-100">
                                        <th className="p-3 border">Composant</th>
                                        <th className="p-3 border">Standard 2026</th>
                                        <th className="p-3 border">Impact Web</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="p-3 border font-bold">CPU</td>
                                        <td className="p-3 border">AMD EPYC / Intel Xeon Gold (24 à 64 cœurs)</td>
                                        <td className="p-3 border">Gère le PHP et les requêtes simultanées.</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border font-bold">RAM</td>
                                        <td className="p-3 border">DDR5 ECC (Correction d'erreur) - 256 Go à 1 To</td>
                                        <td className="p-3 border">Garde les processus actifs et le cache en mémoire rapide.</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border font-bold">Stockage</td>
                                        <td className="p-3 border">NVMe Gen 4 (Enterprise Grade)</td>
                                        <td className="p-3 border">Vitesse de lecture/écriture (IOPS). Crucial pour les bases de données.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )
            },
            {
                title: "Chapitre 2 : La mécanique logicielle (Comment ça marche ?)",
                content: (
                    <div className="space-y-6">
                        <p>Quand vous tapez <code>www.monsite.com</code>, une réaction en chaîne complexe se produit en moins de 200 millisecondes.</p>

                        <h4 className="font-bold text-lg mt-4">2.1 La Résolution DNS (L'annuaire)</h4>
                        <p>Les ordinateurs ne comprennent pas les noms, ils ne comprennent que les adresses IP (ex: <code>192.168.1.1</code>). Le DNS (Domain Name System) est l'intermédiaire.</p>
                        <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-500 my-4">
                            <strong>Le cycle DNS simplifié :</strong>
                            <ol className="list-decimal pl-5 mt-2 space-y-1">
                                <li>Votre navigateur demande l'IP au "Resolver" (ex: votre Box internet).</li>
                                <li>Si inconnu, il demande au "Root Server" (racine d'internet).</li>
                                <li>Puis au serveur TLD (.com, .fr).</li>
                                <li>Enfin au serveur DNS de l'hébergeur (ex: <code>ns1.lws.fr</code>) qui donne l'IP finale.</li>
                            </ol>
                        </div>

                        <h4 className="font-bold text-lg mt-4">2.2 Le Serveur Web (Le Majordome)</h4>
                        <p>Une fois l'IP trouvée, votre navigateur frappe à la porte du serveur sur le port 443 (HTTPS). Un logiciel réceptionne la demande. Il existe trois grands acteurs :</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>Apache :</strong> Le vétéran. Très flexible via les fichiers <code>.htaccess</code>, mais gourmand en mémoire.</li>
                            <li><strong>NGINX :</strong> Le challenger rapide. Conçu pour la haute performance et le "Reverse Proxy".</li>
                            <li><strong>LiteSpeed (LSWS) :</strong> Le moderne (Utilisé par Hostinger/LWS). Compatible Apache mais beaucoup plus rapide grâce à son cache natif (LSCache) et sa gestion des événements.</li>
                        </ul>
                    </div>
                )
            },
            {
                title: "Chapitre 3 : Les Protocoles et la Sécurité",
                content: (
                    <div className="space-y-6">
                        <h4 className="font-bold text-lg">3.1 De HTTP/1.1 à HTTP/3</h4>
                        <p>La manière dont les fichiers sont envoyés a évolué :</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>HTTP/1.1 :</strong> Les fichiers sont envoyés un par un (effet "file d'attente").</li>
                            <li><strong>HTTP/2 :</strong> Multiplexing. On envoie plusieurs fichiers en même temps dans le même tuyau TCP.</li>
                            <li><strong>HTTP/3 (QUIC) :</strong> Basé sur UDP. Plus rapide, surtout sur les réseaux mobiles instables (4G/5G). Vérifiez que votre hébergeur le supporte !</li>
                        </ul>

                        <h4 className="font-bold text-lg mt-4">3.2 SSL / TLS (Le Cadenas)</h4>
                        <p>Le certificat SSL crypte les données entre le client et le serveur. Aujourd'hui, <strong>Let's Encrypt</strong> fournit des certificats gratuits et automatisés. Ne payez plus jamais pour un SSL simple (DV). Seuls les certificats EV (Extended Validation) pour les banques justifient un coût.</p>
                    </div>
                )
            }
        ]
    },
    '/difference-mutualise-vps-cloud': {
        title: "Mutualisé, VPS, Cloud, Dédié : Le Comparatif Technique Approfondi",
        meta: "Analyse technique des architectures d'hébergement. Isolation, Kernel, I/O, Scalabilité : choisissez la bonne infrastructure pour votre projet.",
        h1: "Comprendre les architectures d'hébergement",
        intro: "Choisir un hébergement, c'est comme choisir un logement. Du dortoir (Mutualisé) à la villa privée (Dédié), en passant par l'appartement modulable (Cloud). Mais au-delà des métaphores immobilières, quelles sont les différences techniques réelles en termes de Kernel, d'I/O et de disponibilité ?",
        sections: [
            {
                title: "1. L'Hébergement Mutualisé (Shared Hosting)",
                content: (
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-lg mb-4">
                            <Server className="text-blue-600" size={32} />
                            <div>
                                <h4 className="font-bold text-blue-900">Le concept</h4>
                                <p className="text-sm text-blue-800">Des centaines de comptes utilisateurs sur un seul OS et une seule IP partagée.</p>
                            </div>
                        </div>
                        <h4 className="font-bold">Architecture Technique</h4>
                        <p>En mutualisé, l'isolation est logicielle. Historiquement gérée par les permissions Linux (Chroot), elle est aujourd'hui gérée par des OS spécialisés comme <strong>CloudLinux</strong>. CloudLinux encapsule chaque utilisateur dans un LVE (Lightweight Virtual Environment).</p>
                        <p>Cela permet de limiter :</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>La RAM allouée (ex: 1 Go max).</li>
                            <li>Le CPU (ex: 1 Core à 100%).</li>
                            <li>Les IOPS (Entrées/Sorties disque).</li>
                            <li>Les Entry Processes (Nombre de scripts PHP simultanés).</li>
                        </ul>
                        <p className="text-red-600 font-medium">Le piège : Si le Kernel (noyau) du serveur plante, tout le monde plante. Si l'IP du serveur est blacklistée pour spam, vous êtes impacté.</p>
                    </div>
                )
            },
            {
                title: "2. Le VPS (Virtual Private Server)",
                content: (
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 bg-purple-50 p-4 rounded-lg mb-4">
                            <Cpu className="text-purple-600" size={32} />
                            <div>
                                <h4 className="font-bold text-purple-900">Le concept</h4>
                                <p className="text-sm text-purple-800">Un serveur physique découpé en serveurs virtuels étanches.</p>
                            </div>
                        </div>
                        <h4 className="font-bold">Architecture (KVM vs OpenVZ)</h4>
                        <p>Il existe deux grandes technologies de virtualisation :</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>Conteneurs (LXC / OpenVZ) :</strong> Partage le Kernel de l'hôte. Plus léger, mais vous ne pouvez pas modifier le noyau (ex: installer Docker peut être complexe, impossible de toucher aux modules Kernel).</li>
                            <li><strong>Hyperviseur (KVM / VMware) :</strong> Virtualisation totale. Vous avez votre propre Kernel. C'est comme avoir un serveur dédié. <strong>C'est la norme recommandée en 2026.</strong></li>
                        </ul>
                        <h4 className="font-bold mt-2">Avantages Clés</h4>
                        <p>Vous avez une IP dédiée (réputation email protégée) et des ressources garanties. Le "Voisin bruyant" ne vous impacte pas.</p>
                    </div>
                )
            },
            {
                title: "3. Le Cloud Computing (Public Cloud)",
                content: (
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 bg-orange-50 p-4 rounded-lg mb-4">
                            <Globe className="text-orange-600" size={32} />
                            <div>
                                <h4 className="font-bold text-orange-900">Le concept</h4>
                                <p className="text-sm text-orange-800">Ressources à la demande, découplage Compute/Storage.</p>
                            </div>
                        </div>
                        <h4 className="font-bold">Architecture Distribuée</h4>
                        <p>Sur un VPS classique, si la carte mère du serveur brûle, le VPS s'éteint. Dans le Cloud, il y a "Haute Disponibilité" (HA).</p>
                        <p>Les données sont stockées sur un cluster de stockage (ex: Ceph) répliqué 3 fois. Le calcul (RAM/CPU) se fait sur des nœuds Compute. Si un nœud Compute tombe, votre instance redémarre instantanément sur un autre nœud. C'est l'infrastructure d'Amazon AWS, Google Cloud, et des offres Public Cloud d'OVH.</p>
                        <h4 className="font-bold mt-2">Scalabilité Horizontale</h4>
                        <p>Le Cloud permet d'ajouter des serveurs à la volée (Load Balancing) pour encaisser un pic de trafic, puis de les détruire pour ne pas payer.</p>
                    </div>
                )
            },
            {
                title: "Tableau Comparatif Récapitulatif",
                content: (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-sm">
                            <thead>
                                <tr className="bg-gray-800 text-white">
                                    <th className="p-3 border border-gray-700">Critère</th>
                                    <th className="p-3 border border-gray-700">Mutualisé</th>
                                    <th className="p-3 border border-gray-700">VPS (KVM)</th>
                                    <th className="p-3 border border-gray-700">Cloud / Dédié</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="p-3 border font-bold">Prix mensuel</td>
                                    <td className="p-3 border text-green-600">€ (2-10€)</td>
                                    <td className="p-3 border text-orange-600">€€ (5-50€)</td>
                                    <td className="p-3 border text-red-600">€€€ (50€+)</td>
                                </tr>
                                <tr>
                                    <td className="p-3 border font-bold">Performance</td>
                                    <td className="p-3 border">Variable (Partagée)</td>
                                    <td className="p-3 border">Stable (Garantie)</td>
                                    <td className="p-3 border">Extrême</td>
                                </tr>
                                <tr>
                                    <td className="p-3 border font-bold">Compétences</td>
                                    <td className="p-3 border">Débutant (Panel)</td>
                                    <td className="p-3 border">Intermédiaire (SysAdmin)</td>
                                    <td className="p-3 border">Expert (DevOps)</td>
                                </tr>
                                <tr>
                                    <td className="p-3 border font-bold">Isolation</td>
                                    <td className="p-3 border">Faible (OS partagé)</td>
                                    <td className="p-3 border">Forte (Kernel dédié)</td>
                                    <td className="p-3 border">Totale (Physique)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                )
            }
        ]
    },
    '/comment-choisir-hebergeur': {
        title: "La Checklist Ultime : Comment Choisir son Hébergeur en 2026 ?",
        meta: "Ne vous faites pas avoir par le marketing. Voici les 10 critères techniques et contractuels à vérifier avant de payer.",
        h1: "Les 10 Commandements du choix d'hébergeur",
        intro: "Le marché de l'hébergement est une jungle de promesses marketing : 'Illimité', '100% Uptime', 'Support 24/7'. La réalité est souvent différente. Nous avons analysé les Conditions Générales de Vente (CGV) et les infrastructures techniques pour vous fournir cette checklist vitale.",
        sections: [
            {
                title: "Critère 1 : La vérité sur le stockage 'Illimité'",
                content: (
                    <div className="bg-red-50 p-4 border-l-4 border-red-500 text-gray-800">
                        <p className="font-bold">⚠️ Spoiler : L'illimité n'existe pas.</p>
                        <p>Les disques durs illimités n'existent pas. Si un hébergeur vous promet 'Espace Disque Illimité', vérifiez la limite d'<strong>Inodes</strong> (nombre de fichiers). Souvent limitée à 100 000 ou 200 000 fichiers. Une fois atteinte, vous ne pouvez plus rien ajouter, même s'il reste des Go libres.</p>
                        <p><strong>Préférez une offre claire :</strong> '100 Go NVMe' vaut mieux que 'SSD Illimité' qui sera en réalité bridé.</p>
                    </div>
                )
            },
            {
                title: "Critère 2 : La Performance (TTFB & RAM)",
                content: (
                    <div className="space-y-4">
                        <p>Un site lent ne rank pas sur Google. Voici les specs techniques minimales à exiger en 2026 :</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>Stockage :</strong> NVMe obligatoire (3x plus rapide que le SSD SATA).</li>
                            <li><strong>RAM par processus PHP :</strong> Minimum 512 Mo (memory_limit). Idéalement 1 Go pour WooCommerce.</li>
                            <li><strong>Serveur Web :</strong> LiteSpeed ou NGINX. Fuyez Apache sans cache.</li>
                            <li><strong>Cache :</strong> Redis ou Memcached doivent être disponibles (parfois en option payante, vérifiez !).</li>
                        </ul>
                    </div>
                )
            },
            {
                title: "Critère 3 : La Localisation des Données (Souveraineté)",
                content: (
                    <p>Si vos clients sont en France, vos serveurs DOIVENT être en France.
                    <br/>1. <strong>Latence :</strong> Paris -> Paris = 5ms. New York -> Paris = 150ms. C'est physique.
                    <br/>2. <strong>RGPD :</strong> Héberger des données personnelles hors UE (ex: hébergeurs US comme Bluehost) vous expose au <em>Cloud Act</em>, permettant aux services secrets US d'accéder aux données. Pour la conformité légale, choisissez un hébergeur 100% européen comme LWS ou OVH.</p>
                )
            },
            {
                title: "Critère 4 : Le Support Client (Le test du dimanche)",
                content: (
                    <p>Tout le monde promet du 24/7. Mais est-ce un chatbot ou un ingénieur ?
                    <br/><strong>Le Test :</strong> Avant d'acheter, envoyez un ticket le dimanche matin. Si vous n'avez pas de réponse en 2h, fuyez.
                    <br/>Vérifiez aussi la présence d'un numéro de téléphone <strong>non surtaxé</strong>. En cas de panne critique (site e-commerce planté), le chat ne suffit pas.</p>
                )
            },
            {
                title: "Critère 5 : Les Sauvegardes (La ceinture de sécurité)",
                content: (
                    <div className="space-y-2">
                        <p>Une sauvegarde sur le <em>même</em> serveur ne sert à rien si le serveur brûle (cf. incendie OVH Strasbourg).</p>
                        <p><strong>Exigez :</strong></p>
                        <ul className="list-disc pl-5">
                            <li>Sauvegarde J-1 (Quotidienne).</li>
                            <li>Stockée sur un datacenter physiquement distant.</li>
                            <li>Restaurable en 1 clic par vous-même (pas besoin d'ouvrir un ticket payant).</li>
                        </ul>
                    </div>
                )
            },
            {
                title: "Tableau de synthèse : Les Red Flags (À fuir)",
                content: (
                    <table className="w-full text-left border-collapse text-sm mt-4">
                        <thead>
                            <tr className="bg-red-600 text-white">
                                <th className="p-3">Mention Marketing</th>
                                <th className="p-3">Réalité Technique (Le Piège)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b">
                                <td className="p-3 font-bold">"Bande passante illimitée"</td>
                                <td className="p-3">Vitesse bridée après X Go de transfert (ex: passage de 1Gbps à 10Mbps).</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-3 font-bold">"Domaine offert à vie"</td>
                                <td className="p-3">Souvent uniquement la 1ère année, puis renouvellement au prix fort (20€+).</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-3 font-bold">"Prix : 1€/mois"</td>
                                <td className="p-3">Seulement si vous payez 48 mois d'avance (100€ à sortir tout de suite).</td>
                            </tr>
                        </tbody>
                    </table>
                )
            }
        ]
    }
};

export const GuideArticle: React.FC = () => {
    const location = useLocation();
    const data = guides[location.pathname] || guides['/guide-hebergement-web'];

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
            <div className="bg-slate-900 text-white border-b border-slate-800 py-20 px-4 relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-10 opacity-10">
                    <BookOpen size={200} />
                 </div>
                <div className="max-w-4xl mx-auto relative z-10">
                    <div className="inline-flex items-center gap-2 bg-blue-600/30 border border-blue-500 text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                        <BookOpen size={14} /> Dossier Expert 2026
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight">{data.h1}</h1>
                    <p className="text-xl text-slate-300 leading-relaxed max-w-2xl font-light">
                        {data.intro}
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-4 py-16">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Main Article */}
                    <div className="lg:w-3/4 space-y-16">
                        {data.sections.map((section, idx) => (
                            <div key={idx} className="group">
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-4 pb-4 border-b border-gray-100">
                                    <span className="flex items-center justify-center w-10 h-10 bg-slate-900 text-white rounded-lg text-lg font-black shadow-lg shadow-blue-900/20 group-hover:scale-110 transition-transform duration-300">{idx + 1}</span>
                                    {section.title}
                                </h2>
                                <div className="text-gray-700 leading-relaxed text-lg prose prose-lg prose-blue max-w-none">
                                    {section.content}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Sidebar Sticky */}
                    <div className="lg:w-1/4">
                        <div className="sticky top-24 space-y-8">
                             {/* Summary Box */}
                             <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <Zap size={18} className="text-yellow-500"/> En bref
                                </h4>
                                <ul className="text-sm space-y-3 text-gray-600">
                                    <li className="flex items-start gap-2">
                                        <CheckCircle size={14} className="mt-1 text-green-500 shrink-0"/>
                                        <span>Sécurisez toujours avec SSL</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle size={14} className="mt-1 text-green-500 shrink-0"/>
                                        <span>NVMe est le standard 2026</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle size={14} className="mt-1 text-green-500 shrink-0"/>
                                        <span>Pensez à la sauvegarde J-1</span>
                                    </li>
                                </ul>
                             </div>

                             {/* CTA Box */}
                             <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6 text-white shadow-xl text-center">
                                 <h4 className="font-bold text-lg mb-2">Besoin d'aide ?</h4>
                                 <p className="text-sm text-blue-100 mb-6">Pour démarrer sans erreur technique, choisissez une solution clé en main.</p>
                                 <Button variant="lws-giant" onClick={() => window.open('https://www.lws.fr', '_blank')} className="w-full text-sm py-3 px-4 bg-white text-blue-900 hover:bg-blue-50 border-none shadow-none">
                                     Voir LWS (Recommandé)
                                 </Button>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Navigation */}
                <div className="mt-20 pt-10 border-t border-gray-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Continuer la lecture</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        <Link to="/meilleurs-hebergeurs-web" className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all group">
                            <div className="bg-blue-100 p-3 rounded-full text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <Server size={20} />
                            </div>
                            <div>
                                <div className="font-bold text-gray-900">Le Comparatif 2026</div>
                                <div className="text-sm text-gray-500">Voir le classement</div>
                            </div>
                            <ArrowRight className="ml-auto text-gray-300 group-hover:text-blue-500" />
                        </Link>
                        <Link to="/hebergeur-web-debutant" className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 hover:border-green-500 hover:shadow-md transition-all group">
                             <div className="bg-green-100 p-3 rounded-full text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                                <BookOpen size={20} />
                            </div>
                            <div>
                                <div className="font-bold text-gray-900">Tuto Débutant</div>
                                <div className="text-sm text-gray-500">Créer son site facilement</div>
                            </div>
                            <ArrowRight className="ml-auto text-gray-300 group-hover:text-green-500" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};