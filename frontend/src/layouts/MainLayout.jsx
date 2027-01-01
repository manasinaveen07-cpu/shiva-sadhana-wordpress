import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PromoBar from './PromoBar.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import CartDrawer from './CartDrawer.jsx';
import { useAppContext } from '../context/CartContext.jsx';

export default function MainLayout({ children }) {
  const location = useLocation();
  const { toasts } = useAppContext();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    function onScroll() {
      const scrollTop = window.scrollY || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);
      setShowTopBtn(scrollTop > 420);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="ss-app-shell">
      <div className="ss-scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <PromoBar />
      <Header />
      <div key={location.pathname} className="ss-page-transition">
        {children}
      </div>
      <Footer />
      <CartDrawer />

      <button
        type="button"
        className={`ss-back-to-top${showTopBtn ? ' is-shown' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll back to top"
      >
        &uarr;
      </button>

      {toasts.length > 0 && (
        <div className="ss-toast-container" aria-live="polite">
          {toasts.map((toast) => (
            <div className="ss-toast" key={toast.id}>
              {toast.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
