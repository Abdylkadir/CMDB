import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';
import { ProfileModal } from '@/shared/ui/ProfileModal';
import styles from './Header.module.css';

export const Header = () => {
  const navigate = useNavigate();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const user = useAppSelector((state) => state.auth.user);

  const handleLogoClick = () => {
    navigate('/'); // Переход на главную страницу
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo} onClick={handleLogoClick}>
            <img src="logo/logo.png" alt="CMDB Logo" className={styles.logoImage} />
          </div>
          <div className={styles.placeholder}></div>
          
          <button 
            className={styles.profileButton}
            onClick={() => setIsProfileModalOpen(true)}
          >
            <img 
              src="public/icon/user.svg" 
              alt="Profile" 
              className={styles.profileIcon}
            />
          </button>
        </div>
      </header>

      <ProfileModal 
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />
    </>
  );
};
