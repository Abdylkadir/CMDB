import { useState } from 'react';
import styles from './EditProfileModal.module.css';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EditProfileModal = ({ isOpen, onClose }: EditProfileModalProps) => {
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [phone, setPhone] = useState('');

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSave = () => {
    console.log('Сохранение данных:', { lastName, firstName, middleName, phone });
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.iconContainer}>
            <img 
              src="/public/icon/settings.svg" 
              alt="Settings" 
              className={styles.settingsIcon}
            />
          </div>
          <h2 className={styles.title}>Изменить данные</h2>
        </div>

        <div className={styles.form}>
          <input
            type="text"
            placeholder="Фамилия"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className={styles.input}
          />
          <input
            type="text"
            placeholder="Имя"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className={styles.input}
          />
          <input
            type="text"
            placeholder="Отчество"
            value={middleName}
            onChange={(e) => setMiddleName(e.target.value)}
            className={styles.input}
          />
          <input
            type="tel"
            placeholder="Номер телефона"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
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
