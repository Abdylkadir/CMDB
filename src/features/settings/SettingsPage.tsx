import { useState } from 'react';
import { AddEmployeeModal } from './AddEmployeeModal';
import { AddIntegrationModal } from './AddIntegrationModal';
import { RemoveEmployeeModal } from './RemoveEmployeeModal';
import { SuccessNotification } from '@/shared/ui/SuccessNotification';
import styles from './SettingsPage.module.css';

export const SettingsPage = () => {
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);
  const [isAddIntegrationOpen, setIsAddIntegrationOpen] = useState(false);
  const [isRemoveEmployeeOpen, setIsRemoveEmployeeOpen] = useState(false);
  const [showEmployeeAdded, setShowEmployeeAdded] = useState(false);
  const [showEmployeeRemoved, setShowEmployeeRemoved] = useState(false);

  const handleEmployeeAdded = () => {
    setShowEmployeeAdded(true);
  };

  const handleEmployeeRemoved = () => {
    setShowEmployeeRemoved(true);
  };

  return (
    <div className={styles.settingsPage}>
      <h1 className={styles.title}>Настройки</h1>

      <div className={styles.actions}>
        <button 
          className={styles.actionButton}
          onClick={() => setIsAddEmployeeOpen(true)}
        >
          <div className={styles.iconCircle}>
            <img src="/public/icon/add.svg" alt="" />
          </div>
          <span className={styles.buttonText}>Добавить сотрудника</span>
        </button>

        <button 
          className={styles.actionButton}
          onClick={() => setIsAddIntegrationOpen(true)}
        >
          <div className={styles.iconCircle}>
            <img src="/public/icon/add.svg" alt="" />
          </div>
          <span className={styles.buttonText}>Добавить интеграцию</span>
        </button>

        <button 
          className={styles.actionButton}
          onClick={() => setIsRemoveEmployeeOpen(true)}
        >
          <div className={styles.iconCircle}>
            <img src="/public/icon/add.svg" alt="" />
          </div>
          <span className={styles.buttonText}>Удалить сотрудника</span>
        </button>
      </div>

      <AddEmployeeModal 
        isOpen={isAddEmployeeOpen}
        onClose={() => setIsAddEmployeeOpen(false)}
        onSuccess={handleEmployeeAdded}
      />

      <AddIntegrationModal 
        isOpen={isAddIntegrationOpen}
        onClose={() => setIsAddIntegrationOpen(false)}
      />

      <RemoveEmployeeModal 
        isOpen={isRemoveEmployeeOpen}
        onClose={() => setIsRemoveEmployeeOpen(false)}
        onSuccess={handleEmployeeRemoved}
      />

      <SuccessNotification 
        isOpen={showEmployeeAdded}
        message="Сотрудник добавлен! На указанную почту придёт пароль"
        onClose={() => setShowEmployeeAdded(false)}
      />

      <SuccessNotification 
        isOpen={showEmployeeRemoved}
        message="Сотрудник удалён!"
        onClose={() => setShowEmployeeRemoved(false)}
      />
    </div>
  );
};
