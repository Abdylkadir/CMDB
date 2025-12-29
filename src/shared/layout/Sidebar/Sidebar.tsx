import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

interface SidebarItem {
  id: string;
  label: string;
  path: string;
  icon?: string;
}

const topMenuItems: SidebarItem[] = [
  { id: 'dashboards', label: 'Дашборды', path: '/dashboards' },
  { id: 'ci', label: 'CI', path: '/ci' },
  { id: 'dependency-map', label: 'Карта зависимостей', path: '/dependency-map' },
  { id: 'history', label: 'История изменений', path: '/history' },
];

const bottomMenuItems: SidebarItem[] = [
  { id: 'settings', label: 'Настройки', path: '/settings' },
];

export const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        <div className={styles.topMenu}>
          {topMenuItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
              }
            >
              <span className={styles.navLabel}>{item.label}</span>
              <span className={styles.navArrow}>›</span>
            </NavLink>
          ))}
        </div>

        <div className={styles.bottomMenu}>
          {bottomMenuItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
              }
            >
              <span className={styles.navLabel}>{item.label}</span>
              <span className={styles.navArrow}>›</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </aside>
  );
};
