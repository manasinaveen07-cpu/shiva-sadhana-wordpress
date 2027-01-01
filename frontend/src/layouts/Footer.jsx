import { Link } from 'react-router-dom';
import { useAppContext } from '../context/CartContext.jsx';
import { SocialIcon } from '../components/SocialIcons.jsx';

export default function Footer() {
  const { siteConfig } = useAppContext();
  const footer = siteConfig.footer || {};
  const social = siteConfig.socialLinks || {};

  return (
    <footer id="colophon" className="ss-site-footer" role="contentinfo">
      <div className="ss-container">
        <div className="ss-footer-grid">
          <div>
            <h3 className="ss-footer-heading">About Us</h3>
            <p className="ss-footer-about">{footer.aboutText}</p>
            <Link to="/about" style={{ color: 'var(--ss-beige)', fontSize: '0.88rem', fontWeight: 500 }}>
              Read More About Us &rarr;
            </Link>
          </div>

          <div>
            <h3 className="ss-footer-heading">Offerings</h3>
            <ul className="ss-footer-links">
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/travel">Travel</Link></li>
              <li><Link to="/shraddha-kriya">Shraddha Kriya</Link></li>
              <li><Link to="/accommodation">Accommodation</Link></li>
              <li><Link to="/meditation-retreat-center">Meditation Retreat Center</Link></li>
              <li><Link to="/articles">Articles</Link></li>
              <li><Link to="/sadhana-squad">Sadhana Squad</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="ss-footer-heading">Policies &amp; Community</h3>
            <ul className="ss-footer-links">
              <li><Link to="/sadhana-squad">Sadhana Squad</Link></li>
              <li><Link to="/refund-policy">Refund Policy</Link></li>
              <li><Link to="/terms-and-conditions">Terms &amp; Conditions</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/track">Track Booking / Enquiry</Link></li>
              <li><Link to="/admin">Operations Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="ss-footer-heading">Connect With Us</h3>
            <p className="ss-footer-about">
              Follow Shiva Sadhana for sacred journeys, articles, and sanctuary updates.
              <br />
              <span style={{ display: 'inline-block', marginTop: 8 }}>
                Email: <a href="mailto:team@shivasadhana.in" style={{ color: 'var(--ss-beige)' }}>team@shivasadhana.in</a>
                <br />
                Phone: <a href="tel:08069377929" style={{ color: 'var(--ss-beige)' }}>080 69377929</a>
                <br />
                B 37/171, Birdopur, Dr. Usha Gupta Lane, Mahmoorganj, Varanasi-221010 (U.P.)
              </span>
            </p>
            <div className="ss-footer-socials">
              {social.instagram && (
                <a href={social.instagram} className="ss-footer-social-btn" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <SocialIcon network="instagram" />
                </a>
              )}
              {social.facebook && (
                <a href={social.facebook} className="ss-footer-social-btn" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <SocialIcon network="facebook" />
                </a>
              )}
              {social.youtube && (
                <a href={social.youtube} className="ss-footer-social-btn" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <SocialIcon network="youtube" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="ss-footer-bottom">
          <span>&copy; {new Date().getFullYear()} {footer.copyright || 'Shiva Sadhana. All rights reserved.'}</span>
          <span>Use code SHIVA10 on eligible store products</span>
        </div>
      </div>
    </footer>
  );
}
