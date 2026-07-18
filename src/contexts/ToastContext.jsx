import { createContext, useContext, useState, useCallback, useRef } from 'react';
import { FiCheck, FiX, FiAlertTriangle, FiStar } from 'react-icons/fi';
import './ToastContext.css';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const counterRef = useRef(0);

  const addToast = useCallback(({ message, type = 'info', duration = 4000 }) => {
    const id = ++counterRef.current;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}

// ── Inline Toast components (no extra file needed) ──────────
function ToastContainer({ toasts, removeToast }) {
  if (!toasts.length) return null;
  return (
    <div className="toast-container" aria-live="polite" aria-atomic="false">
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  );
}

const ICONS = {
  success: FiCheck,
  error: FiX,
  warning: FiAlertTriangle,
  info: FiStar,
  welcome: FiStar,
};

function ToastItem({ toast, onClose }) {
  const Icon = ICONS[toast.type] || ICONS.info;
  return (
    <div className={`toast toast--${toast.type}`} role="alert">
      <span className="toast__icon"><Icon /></span>
      <span className="toast__message">{toast.message}</span>
      <button className="toast__close" onClick={onClose} aria-label="Dismiss">
        <FiX />
      </button>
    </div>
  );
}
