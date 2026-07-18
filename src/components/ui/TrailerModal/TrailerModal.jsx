import { useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import './TrailerModal.css';

const TrailerModal = ({ videoKey, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!videoKey) return null;

  return (
    <div className="trailer-modal" onClick={onClose} role="dialog" aria-modal="true">
      <button className="trailer-modal__close" onClick={onClose} aria-label="Close trailer">
        <FiX />
      </button>
      <div className="trailer-modal__content" onClick={(e) => e.stopPropagation()}>
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default TrailerModal;
