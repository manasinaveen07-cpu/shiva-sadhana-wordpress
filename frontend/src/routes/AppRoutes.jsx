import { Route, Routes } from 'react-router-dom';
import HomePage from '../pages/HomePage.jsx';
import ShopPage from '../pages/ShopPage.jsx';
import CartPage from '../pages/CartPage.jsx';
import CheckoutPage from '../pages/CheckoutPage.jsx';
import TravelPage from '../pages/TravelPage.jsx';
import ShraddhaKriyaPage from '../pages/ShraddhaKriyaPage.jsx';
import AccommodationPage from '../pages/AccommodationPage.jsx';
import RetreatPage from '../pages/RetreatPage.jsx';
import ArticlesPage from '../pages/ArticlesPage.jsx';
import ArticleDetailPage from '../pages/ArticleDetailPage.jsx';
import SadhanaSquadPage from '../pages/SadhanaSquadPage.jsx';
import LegalPage from '../pages/LegalPage.jsx';
import AboutPage from '../pages/AboutPage.jsx';
import TrackRequestPage from '../pages/TrackRequestPage.jsx';
import AdminPage from '../pages/AdminPage.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/shop" element={<ShopPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/travel" element={<TravelPage />} />
      <Route path="/shraddha-kriya" element={<ShraddhaKriyaPage />} />
      <Route path="/accommodation" element={<AccommodationPage />} />
      <Route path="/meditation-retreat-center" element={<RetreatPage />} />
      <Route path="/articles" element={<ArticlesPage />} />
      <Route path="/articles/:slug" element={<ArticleDetailPage />} />
      <Route path="/sadhana-squad" element={<SadhanaSquadPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/track" element={<TrackRequestPage />} />
      <Route
        path="/refund-policy"
        element={<LegalPage title="Refund Policy" description="Placeholder Refund Policy — replace with official client-approved policy copy prior to launch." />}
      />
      <Route
        path="/terms-and-conditions"
        element={<LegalPage title="Terms & Conditions" description="Placeholder Terms & Conditions — replace with official client-approved legal terms prior to launch." />}
      />
      <Route
        path="/privacy-policy"
        element={<LegalPage title="Privacy Policy" description="Placeholder Privacy Policy — replace with official client-approved privacy statement prior to launch." />}
      />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
  );
}
