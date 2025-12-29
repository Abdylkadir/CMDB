import { useState } from 'react';
import styles from './AddEmployeeModal.module.css';

interface AddEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AddEmployeeModal = ({ isOpen, onClose, onSuccess }: AddEmployeeModalProps) => {
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSave = () => {
    // TODO: Логика добавления сотрудника
    console.log('Добавление сотрудника:', { lastName, firstName, middleName, email, role });
    onSuccess();
    onClose();
    setLastName('');
    setFirstName('');
    setMiddleName('');
    setEmail('');
    setRole('');
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.iconContainer}>
            <img src="/public/icon/add.svg" alt="" />
          </div>
          <h2 className={styles.title}>Добавить сотрудника</h2>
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
          <input
            type="text"
            placeholder="Выберите роль"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className={styles.input}
          />
          <button className={styles.rightsButton}>
            Настроить права
          </button>
        </div>

        <button onClick={handleSave} className={styles.saveButton}>
          Сохранить
        </button>
      </div>
    </div>
  );
};
