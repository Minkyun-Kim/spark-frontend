import { useEffect } from 'react';
import '../../styles/admin.css';

const AdminModal = ({ title, isOpen, onClose, children, footer }) => {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="admin-modal__overlay" role="dialog" aria-modal="true">
      <div className="admin-modal">
        <header className="admin-modal__header">
          <h2>{title}</h2>
          <button type="button" className="spark-button spark-button--ghost" onClick={onClose}>
            닫기
          </button>
        </header>
        <div className="admin-modal__body">{children}</div>
        {footer && <div className="admin-modal__footer">{footer}</div>}
      </div>
    </div>
  );
};

export default AdminModal;
