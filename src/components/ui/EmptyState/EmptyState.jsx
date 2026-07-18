import { Link } from 'react-router-dom';
import { FiFilm } from 'react-icons/fi';
import './EmptyState.css';

const EmptyState = ({
  icon: Icon = FiFilm,
  title,
  message,
  ctaLabel,
  ctaTo,
}) => (
  <div className="empty-state">
    <div className="empty-state__icon">
      <Icon />
    </div>
    <h2 className="empty-state__title">{title}</h2>
    {message && <p className="empty-state__message">{message}</p>}
    {ctaLabel && ctaTo && (
      <Link to={ctaTo} className="empty-state__cta">
        {ctaLabel}
      </Link>
    )}
  </div>
);

export default EmptyState;
