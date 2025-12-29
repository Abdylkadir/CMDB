import { useEffect, useRef } from 'react';
import styles from './ContextMenu.module.css';

interface ContextMenuItem {
  label: string;
  icon?: string;
  onClick: () => void;
  checked?: boolean;
}

interface ContextMenuProps {
  isOpen: boolean;
  x: number;
  y: number;
  items: ContextMenuItem[];
  onClose: () => void;
}

export const ContextMenu = ({ isOpen, x, y, items, onClose }: ContextMenuProps) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      className={styles.contextMenu}
      style={{ top: y, left: x }}
    >
      {items.map((item, index) => (
        <button
          key={index}
          className={styles.menuItem}
          onClick={() => {
            item.onClick();
            onClose();
          }}
        >
          {item.checked !== undefined && (
            <span className={styles.checkIcon}>
              {item.checked ? '✓' : ''}
            </span>
          )}
          {item.icon && <span className={styles.icon}>{item.icon}</span>}
          <span className={styles.label}>{item.label}</span>
        </button>
      ))}
    </div>
  );
};
