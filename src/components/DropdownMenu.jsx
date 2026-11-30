import { useEffect, useRef } from 'react';

export default function DropdownMenu({ items, onClose, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) onClose();
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className={`dropdown-menu ${className}`} ref={ref} role="menu">
      {items.map((item, index) => {
        const Icon = item.icon;
        if (item.divider) return <div className="dropdown-divider" key={`divider-${index}`} />;
        return (
          <button
            type="button"
            className={`dropdown-item ${item.danger ? 'dropdown-item--danger' : ''}`}
            key={item.label}
            role="menuitem"
            onClick={() => {
              item.onClick?.();
              onClose();
            }}
          >
            {Icon && <Icon size={17} strokeWidth={1.9} />}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
