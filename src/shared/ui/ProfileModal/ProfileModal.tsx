import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { logout } from '@/features/auth/authSlice';
import { useNavigate } from 'react-router-dom';
import { EditProfileModal } from '@/shared/ui/EditProfileModal';
import { ChangePasswordModal } from '@/shared/ui/ChangePasswordModal';
import styles from './ProfileModal.module.css';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal = ({ isOpen, onClose }: ProfileModalProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);
  
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

  if (!isOpen && !isEditProfileOpen && !isChangePasswordOpen) return null;

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleEditProfile = () => {
    setIsEditProfileOpen(true);
  };

  const handleChangePassword = () => {
    setIsChangePasswordOpen(true);
  };

  const handleCloseEditProfile = () => {
    setIsEditProfileOpen(false);
  };

  const handleCloseChangePassword = () => {
    setIsChangePasswordOpen(false);
  };

  return (
    <>
      {isOpen && !isEditProfileOpen && !isChangePasswordOpen && (
        <div className={styles.overlay} onClick={handleOverlayClick}>
          <div className={styles.modal}>
            <div className={styles.header}>
              <div className={styles.iconContainer}>
                <img 
                  src="public/icon/user.svg" 
                  alt="Profile" 
                  className={styles.profileIcon}
                />
              </div>
              <div className={styles.userInfo}>
                <div className={styles.userName}>{user?.lastName || 'Фамилия'}</div>
                <div className={styles.userName}>{user?.firstName || 'Имя'}</div>
                <div className={styles.userName}>{user?.middleName || 'Отчество'}</div>
              </div>
            </div>

            <div className={styles.buttons}>
              <button className={styles.button} onClick={handleEditProfile}>
                Изменить данные
              </button>
              <button className={styles.button} onClick={handleChangePassword}>
                Изменить пароль
              </button>
            </div>

            <button className={styles.logoutButton} onClick={handleLogout}>
              <span className={styles.logoutIcon}><img src="/public/icon/exit.png" alt="" /></span>
              Выйти из аккаунта
            </button>
          </div>
        </div>
      )}

      <EditProfileModal 
        isOpen={isEditProfileOpen}
        onClose={handleCloseEditProfile}
      />

      <ChangePasswordModal 
        isOpen={isChangePasswordOpen}
        onClose={handleCloseChangePassword}
      />
    </>
  );
};
