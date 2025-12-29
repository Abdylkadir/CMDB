import { useEffect } from 'react';
import styles from './SuccessNotification.module.css';

interface SuccessNotificationProps {
  isOpen: boolean;
  message: string;
  onClose: () => void;
}

export const SuccessNotification = ({ isOpen, message, onClose }: SuccessNotificationProps) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.notification}>
        <p className={styles.message}>{message}</p>
      </div>
    </div>
  );
};
