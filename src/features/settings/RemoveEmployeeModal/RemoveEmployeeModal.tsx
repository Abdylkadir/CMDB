import { useState } from 'react';
import styles from './RemoveEmployeeModal.module.css';

interface RemoveEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const RemoveEmployeeModal = ({ isOpen, onClose, onSuccess }: RemoveEmployeeModalProps) => {
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleRemove = () => {
    // TODO: Логика удаления сотрудника
    console.log('Удаление сотрудника:', { lastName, firstName, middleName, email });
    onSuccess();
    onClose();
    setLastName('');
    setFirstName('');
    setMiddleName('');
    setEmail('');
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.iconContainer}>
            <img src="/public/icon/add.svg" alt="" />
          </div>
          <h2 className={styles.title}>Удалить сотрудника</h2>
        </div>

        <div className={styles.form}>
          <input
            type="text"
            placeholder="Введите фамилию"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className={styles.input}
          />
          <input
            type="text"
            placeholder="Введите имя"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className={styles.input}
          />
          <input
            type="text"
            placeholder="Введите отчество"
            value={middleName}
            onChange={(e) => setMiddleName(e.target.value)}
            className={styles.input}
          />
          <input
            type="email"
            placeholder="Введите почту"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
          />
        </div>

        <button onClick={handleRemove} className={styles.removeButton}>
          Удалить
        </button>
      </div>
    </div>
  );
};
