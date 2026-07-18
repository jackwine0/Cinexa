import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer__inner">
      <Link to="/home" className="footer__logo">
        <span className="footer__logo-mark">C</span>INEXA
      </Link>

      <ul className="footer__links">
        <li><Link to="/browse">Browse</Link></li>
        <li><Link to="/watchlist">Watchlist</Link></li>
        <li><a href="mailto:support@cinexa.tv">Support</a></li>
      </ul>

      <p className="footer__copy">© {new Date().getFullYear()} Cinexa. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
