import { useState } from 'react';
import styles from './ImportCIModal.module.css';

interface ImportCIModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ImportCIModal = ({ isOpen, onClose }: ImportCIModalProps) => {
  const [file, setFile] = useState<File | null>(null);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleImport = () => {
    if (!file) {
      alert('Выберите файл для импорта');
      return;
    }
    // TODO: Логика импорта файла
    console.log('Импорт файла:', file.name);
    onClose();
    setFile(null);
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.iconContainer}>
            <img src="/public/icon/add.svg" alt="" />
          </div>
          <h2 className={styles.title}>Импорт CI</h2>
        </div>

        <div className={styles.uploadArea}>
          <input
            type="file"
            id="file-upload"
            className={styles.fileInput}
            onChange={handleFileChange}
            accept=".csv,.xlsx,.xls"
          />
          <label htmlFor="file-upload" className={styles.uploadLabel}>
            {file ? file.name : 'Выберите файл для загрузки'}
          </label>
        </div>

        <button onClick={handleImport} className={styles.importButton}>
          Импортировать
        </button>
      </div>
    </div>
  );
};
