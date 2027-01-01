import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAppContext } from '../context/CartContext.jsx';
import { SocialIcon } from '../components/SocialIcons.jsx';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Travel', to: '/travel' },
  { label: 'Shraddha Kriya', to: '/shraddha-kriya' },
  { label: 'Accommodation', to: '/accommodation' },
  { label: 'Meditation Retreat Center', to: '/meditation-retreat-center' },
  { label: 'Articles', to: '/articles' },
  { label: 'Sadhana Squad', to: '/sadhana-squad' },
];

export default function Header() {
  const { siteConfig, cartCount, setCartDrawerOpen } = useAppContext();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const social = siteConfig.socialLinks || {};

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  return (
    <>
      <header id="ss-site-header" className={`ss-site-header${scrolled ? ' is-scrolled' : ''}`} role="banner">
        <div className="ss-container ss-header-inner">
          <div className="ss-header-brand">
            <Link to="/" className="ss-brand-link" rel="home" aria-label="Shiva Sadhana Home">
              <img
                src="/assets/shiva-sadhana-logo.png"
                alt="Shiva Sadhana"
                className="ss-brand-logo-img"
                style={{ maxHeight: 54, width: 'auto', objectFit: 'contain' }}
              />
            </Link>
          </div>

          <nav className="ss-nav-wrap" aria-label="Primary Navigation">
            <ul className="ss-nav-menu">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => (isActive ? 'current-menu-item' : '')}
                    style={({ isActive }) => (isActive ? { color: 'var(--ss-earth)' } : undefined)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ss-header-actions">
            <div className="ss-header-social-desktop">
              {social.instagram && (
                <a href={social.instagram} className="ss-icon-link" target="_blank" rel="noopener noreferrer" aria-label="Shiva Sadhana on Instagram">
                  <SocialIcon network="instagram" />
                </a>
              )}
              {social.facebook && (
                <a href={social.facebook} className="ss-icon-link" target="_blank" rel="noopener noreferrer" aria-label="Shiva Sadhana on Facebook">
                  <SocialIcon network="facebook" />
                </a>
              )}
            </div>

            <button
              type="button"
              className="ss-cart-link"
              aria-label="Open Shopping Cart"
              style={{ border: 'none' }}
              onClick={() => setCartDrawerOpen(true)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <span className="ss-cart-count">{cartCount}</span>
            </button>

            <button
              type="button"
              id="ss-mobile-toggle"
              className="ss-mobile-toggle"
              aria-expanded={drawerOpen}
              aria-controls="ss-mobile-drawer"
              aria-label="Open Navigation Menu"
              onClick={() => setDrawerOpen(true)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div id="ss-mobile-drawer" className={`ss-mobile-drawer${drawerOpen ? ' is-open' : ''}`} aria-hidden={!drawerOpen} role="dialog" aria-modal="true" aria-label="Mobile Navigation">
        <div className="ss-mobile-backdrop" onClick={() => setDrawerOpen(false)} />
        <div className="ss-mobile-panel">
          <div className="ss-mobile-panel-head">
            <span className="ss-brand-title">Shiva Sadhana</span>
            <button type="button" className="ss-mobile-close" aria-label="Close Menu" onClick={() => setDrawerOpen(false)}>
              &times;
            </button>
          </div>
          <nav aria-label="Mobile Menu">
            <ul className="ss-mobile-nav">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} onClick={() => setDrawerOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/admin" onClick={() => setDrawerOpen(false)}>
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
