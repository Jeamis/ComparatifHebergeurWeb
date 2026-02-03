import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShieldCheck, Gift, Star } from 'lucide-react';
import { Button } from './Button';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  // Scroll to top on route change
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-lws-dark p-1.5 rounded text-white">
                <ShieldCheck size={24} />
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900 hidden sm:block">
                Comparatif<span className="text-lws-dark">Hébergeur</span>Web
              </span>
              <span className="font-bold text-xl tracking-tight text-gray-900 sm:hidden">
                Comparatif<span className="text-lws-dark">HW</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-6 items-center">
              <Link to="/meilleurs-hebergeurs-web" className="text-sm font-medium text-gray-700 hover:text-lws">Meilleurs Hébergeurs</Link>
              <Link to="/avis-hebergeur-web" className="text-sm font-medium text-gray-700 hover:text-lws">Avis</Link>
              <Link to="/comparaison-hebergeur" className="text-sm font-medium text-gray-700 hover:text-lws">Comparatifs</Link>
              <Link to="/codes-promo-hebergement" className="text-sm font-medium text-gray-700 hover:text-lws">Codes Promo</Link>
              <Link to="/guides-hebergement-web" className="text-sm font-medium text-gray-700 hover:text-lws">Guides</Link>
              <Button variant="primary" onClick={() => window.location.href='https://www.lws.fr'}>
                Top 2026
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700 p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4 shadow-xl absolute w-full z-50">
            <Link to="/" className="block text-gray-800 font-medium py-2 border-b border-gray-50" onClick={() => setIsMenuOpen(false)}>Accueil</Link>
            <Link to="/meilleurs-hebergeurs-web" className="block text-gray-800 font-medium py-2 border-b border-gray-50" onClick={() => setIsMenuOpen(false)}>Meilleurs Hébergeurs</Link>
            <Link to="/avis-hebergeur-web" className="block text-gray-800 font-medium py-2 border-b border-gray-50" onClick={() => setIsMenuOpen(false)}>Avis</Link>
            <Link to="/comparaison-hebergeur" className="block text-gray-800 font-medium py-2 border-b border-gray-50" onClick={() => setIsMenuOpen(false)}>Comparatifs</Link>
            <Link to="/codes-promo-hebergement" className="block text-gray-800 font-medium py-2 border-b border-gray-50" onClick={() => setIsMenuOpen(false)}>Codes Promo</Link>
            <Link to="/guides-hebergement-web" className="block text-gray-800 font-medium py-2" onClick={() => setIsMenuOpen(false)}>Guides</Link>
            <Button fullWidth variant="primary" onClick={() => window.location.href='https://www.lws.fr'}>
              Voir l'offre LWS
            </Button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">À propos</h3>
            <p className="text-sm leading-relaxed mb-4">
              Comparatif indépendant des meilleurs hébergeurs web en France.
            </p>
            <div className="flex flex-col gap-2 text-sm">
                <Link to="/a-propos" className="hover:text-white underline decoration-slate-600">Qui sommes-nous ?</Link>
                <Link to="/contact" className="hover:text-white underline decoration-slate-600">Contact</Link>
            </div>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/meilleurs-hebergeurs-web" className="hover:text-white">Meilleurs Hébergeurs</Link></li>
              <li><Link to="/avis-hebergeur-web" className="hover:text-white">Tous nos Avis</Link></li>
              <li><Link to="/comparaison-hebergeur" className="hover:text-white">Comparatifs</Link></li>
              <li><Link to="/guides-hebergement-web" className="hover:text-white">Guides & Conseils</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Top Recommandé</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/avis-lws" className="flex items-center gap-2 hover:text-white group">
                  <Star size={16} className="text-lws-accent" />
                  <span className="font-bold text-white group-hover:underline">Avis LWS (Test 2026)</span>
                </Link>
              </li>
              <li>
                <Link to="/code-promo-lws" className="flex items-center gap-2 hover:text-white group">
                  <Gift size={16} className="text-lws-accent" />
                  <span className="font-bold text-white group-hover:underline">Code Promo LWS (-75%)</span>
                </Link>
              </li>
              <li><Link to="/meilleur-hebergeur-wordpress" className="hover:text-white">Meilleur Hébergeur WP</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Légal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/mentions-legales" className="hover:text-white">Mentions légales</Link></li>
              <li><Link to="/conditions-utilisation" className="hover:text-white">CGU</Link></li>
              <li><Link to="/politique-confidentialite" className="hover:text-white">Politique de confidentialité</Link></li>
              <li><Link to="/politique-cookies" className="hover:text-white">Cookies</Link></li>
              <li><Link to="/disclaimer-affiliation" className="hover:text-white">Transparence</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-8 border-t border-slate-700 text-xs text-center text-slate-500">
          <p>© 2026 Comparatif Hébergeur Web. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};