import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import './Error404.css';

const Error404 = () => (
  <div className="error404">
    <div className="error404__glow" aria-hidden="true" />
    <span className="error404__ghost" aria-hidden="true">404</span>

    <div className="error404__content">
      <h1 className="error404__title">Scene missing.</h1>
      <p className="error404__message">
        This page isn't in the catalog. It may have been moved, retitled, or never existed.
      </p>
      <Link to="/home" className="error404__cta">
        <FiArrowLeft /> Back to Cinexa
      </Link>
    </div>
  </div>
);

export default Error404;
