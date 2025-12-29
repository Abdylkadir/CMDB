import { useState } from 'react';
import styles from './AddCIModal.module.css';

interface AddCIModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AddCIModal = ({ isOpen, onClose, onSuccess }: AddCIModalProps) => {
  const [type, setType] = useState('');
  const [owner, setOwner] = useState('');
  const [status, setStatus] = useState('');

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSave = () => {
    // TODO: Логика сохранения CI
    console.log('Добавление CI:', { type, owner, status });
    onSuccess();
    onClose();
    setType('');
    setOwner('');
    setStatus('');
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.iconContainer}>
            <img src="/public/icon/add.svg" alt="" />
          </div>
          <h2 className={styles.title}>Добавить CI</h2>
        </div>

        <div className={styles.form}>
          <input
            type="text"
            placeholder="Введите тип"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={styles.input}
          />
          <input
            type="text"
            placeholder="Введите владельца"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            className={styles.input}
          />
          <input
            type="text"
            placeholder="Введите статус"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={styles.input}
          />
        </div>

        <button onClick={handleSave} className={styles.saveButton}>
          Сохранить
        </button>
      </div>
    </div>
  );
};
