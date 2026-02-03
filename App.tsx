import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Review } from './pages/Review';
import { ReviewsHub } from './pages/ReviewsHub';
import { Comparisons } from './pages/Comparisons';
import { MentionsLegales, Disclaimer, Privacy, Terms, Cookies } from './pages/Legal';
import { StickyCTA } from './components/StickyCTA';
import { PromoCode } from './pages/PromoCode';
import { PromoCodesHub } from './pages/PromoCodesHub';
import { BestWordpress } from './pages/BestWordpress';
import { BeginnerGuide } from './pages/BeginnerGuide';
import { NeedsPages } from './pages/NeedsPages';
import { GuideArticle } from './pages/GuideArticle';
import { Guides } from './pages/Guides';
import { BestHosts } from './pages/BestHosts';
import { About, Contact } from './pages/StaticPages';
import { hosts } from './data';

function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          {/* Main Pages from Spec */}
          <Route path="/" element={<Home />} />
          <Route path="/meilleurs-hebergeurs-web" element={<BestHosts />} />
          <Route path="/avis-hebergeur-web" element={<ReviewsHub />} />
          <Route path="/comparaison-hebergeur" element={<Comparisons />} />
          <Route path="/codes-promo-hebergement" element={<PromoCodesHub />} />
          <Route path="/guides-hebergement-web" element={<Guides />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Sub Pages - Dynamic Generation for Reviews */}
          {hosts.map(host => (
            <Route key={host.id} path={host.reviewLink} element={<Review />} />
          ))}
          
          {/* VS Pages */}
          <Route path="/lws-ou-ovh" element={<Comparisons />} />
          <Route path="/lws-vs-hostinger" element={<Comparisons />} />
          <Route path="/hebergeur-discount-vs-hostinger" element={<Comparisons />} />
          <Route path="/meilleure-alternative-ovh" element={<Comparisons />} />
          
          {/* Money Pages / Promo Codes */}
          <Route path="/code-promo-lws" element={<PromoCode />} />
          <Route path="/code-promo-hebergeur-discount" element={<PromoCode />} />
          <Route path="/bon-plan-hebergement-web" element={<PromoCode />} />

          {/* SEO Needs Pages */}
          <Route path="/meilleur-hebergeur-wordpress" element={<BestWordpress />} />
          <Route path="/hebergeur-web-debutant" element={<BeginnerGuide />} />
          <Route path="/hebergement-prestashop" element={<NeedsPages />} />
          <Route path="/hebergeur-web-francais" element={<NeedsPages />} />
          <Route path="/serveur-vps-pas-cher" element={<NeedsPages />} />

          {/* SEO Guide Pages */}
          <Route path="/guide-hebergement-web" element={<GuideArticle />} />
          <Route path="/difference-mutualise-vps-cloud" element={<GuideArticle />} />
          <Route path="/comment-choisir-hebergeur" element={<GuideArticle />} />

          {/* Legal Pages from Spec */}
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/conditions-utilisation" element={<Terms />} />
          <Route path="/politique-confidentialite" element={<Privacy />} />
          <Route path="/politique-cookies" element={<Cookies />} />
          <Route path="/disclaimer-affiliation" element={<Disclaimer />} />
        </Routes>
      </Layout>
      <StickyCTA />
    </HashRouter>
  );
}

export default App;