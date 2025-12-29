import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import styles from './Home.module.css';

interface DashboardCard {
  id: string;
  title: string;
  icon: string;
  path: string;
}

const cards: DashboardCard[] = [
  { id: 'dashboards', title: 'Дашборды', icon: '/public/icon/1.png', path: '/dashboards' },
  { id: 'ci', title: 'CI', icon: '/public/icon/2.png', path: '/ci' },
  { id: 'dependencies', title: 'Карта зависимостей', icon: '/public/icon/3.png', path: '/dependencies' },
  { id: 'history', title: 'История изменений', icon: '/public/icon/4.png', path: '/history' },
];

export const Home = () => {
  const navigate = useNavigate();
  const [openByDefault, setOpenByDefault] = useState(false);

  const handleCardClick = (path: string) => {
    navigate(path);
  };

  return (
    <div className={styles.homeContainer}>
      <div className={styles.cardsGrid}>
        {cards.map((card) => (
          <div
            key={card.id}
            className={styles.card}
            onClick={() => handleCardClick(card.path)}
          >
            <div className={styles.cardIcon}>
              <img src={card.icon} alt={card.title} />
            </div>
            <h3 className={styles.cardTitle}>{card.title}</h3>
          </div>
        ))}
      </div>

      <div className={styles.checkboxContainer}>
        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={openByDefault}
            onChange={(e) => setOpenByDefault(e.target.checked)}
            className={styles.checkbox}
          />
          <span>Открывать по умолчанию</span>
        </label>
      </div>
    </div>
  );
};
