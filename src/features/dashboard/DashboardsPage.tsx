import { useState } from 'react';
import { ContextMenu } from '@/shared/ui/ContextMenu';
import styles from './DashboardsPage.module.css';

interface Dashboard {
  id: string;
  name: string;
  isPinned: boolean;
  isHidden: boolean;
}

const initialDashboards: Dashboard[] = [
  { id: '1', name: 'Дашборд 1', isPinned: true, isHidden: false },
  { id: '2', name: 'Дашборд 2', isPinned: true, isHidden: false },
  { id: '3', name: 'Дашборд 3', isPinned: false, isHidden: false },
  { id: '4', name: 'Дашборд 4', isPinned: false, isHidden: false },
  { id: '5', name: 'Дашборд 5', isPinned: false, isHidden: false },
  { id: '6', name: 'Дашборд 6', isPinned: false, isHidden: false },
  { id: '7', name: 'Дашборд 7', isPinned: false, isHidden: false },
  { id: '8', name: 'Дашборд 8', isPinned: false, isHidden: false },
];

export const DashboardsPage = () => {
  const [dashboards, setDashboards] = useState<Dashboard[]>(initialDashboards);
  const [visibleCount, setVisibleCount] = useState(6);
  const [showHidden, setShowHidden] = useState(false);
  const [contextMenu, setContextMenu] = useState<{
    isOpen: boolean;
    x: number;
    y: number;
    dashboardId: string | null;
  }>({
    isOpen: false,
    x: 0,
    y: 0,
    dashboardId: null,
  });

  const handleCardClick = (e: React.MouseEvent, dashboardId: string) => {
    e.preventDefault();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setContextMenu({
      isOpen: true,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      dashboardId,
    });
  };

  const togglePin = (id: string) => {
    setDashboards(prev =>
      prev.map(d => (d.id === id ? { ...d, isPinned: !d.isPinned } : d))
    );
  };

  const hideDashboard = (id: string) => {
    setDashboards(prev =>
      prev.map(d => (d.id === id ? { ...d, isHidden: true } : d))
    );
  };

  const showDashboard = (id: string) => {
    setDashboards(prev =>
      prev.map(d => (d.id === id ? { ...d, isHidden: false } : d))
    );
  };

  const getContextMenuItems = (dashboardId: string) => {
    const dashboard = dashboards.find(d => d.id === dashboardId);
    if (!dashboard) return [];

    if (dashboard.isHidden) {
      return [
        {
          label: 'Вернуть на экран',
          onClick: () => showDashboard(dashboardId),
        },
      ];
    }

    return [
      {
        label: dashboard.isPinned ? 'Открепить' : 'Закрепить на экране',
        icon: '✕',
        checked: dashboard.isPinned,
        onClick: () => togglePin(dashboardId),
      },
      {
        label: 'Скрыть',
        icon: '✕',
        onClick: () => hideDashboard(dashboardId),
      },
    ];
  };

  const pinnedDashboards = dashboards.filter(d => d.isPinned && !d.isHidden);
  const visibleDashboards = dashboards.filter(d => !d.isHidden).slice(0, visibleCount);
  const hiddenDashboards = dashboards.filter(d => d.isHidden);
  const hasMore = dashboards.filter(d => !d.isHidden).length > visibleCount;

  const handleShowMore = () => {
    setVisibleCount(prev => prev + 3);
  };

  const toggleShowHidden = () => {
    setShowHidden(!showHidden);
  };

  return (
    <div className={styles.dashboardsPage}>
      <h1 className={styles.title}>Дашборды</h1>

      {/* Закреплённые дашборды */}
      {pinnedDashboards.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Закреплённые дашборды</h2>
          <div className={styles.dashboardGrid}>
            {pinnedDashboards.map((dashboard) => (
              <div
                key={dashboard.id}
                className={styles.dashboardCard}
                onClick={(e) => handleCardClick(e, dashboard.id)}
              >
                <div className={styles.cardContent}>
                  {/* Здесь будет содержимое дашборда */}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Все дашборды */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Все дашборды</h2>
        <div className={styles.dashboardGrid}>
          {visibleDashboards.map((dashboard) => (
            <div
              key={dashboard.id}
              className={styles.dashboardCard}
              onClick={(e) => handleCardClick(e, dashboard.id)}
            >
              <div className={styles.cardContent}>
                {/* Здесь будет содержимое дашборда */}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Кнопка "Показать ещё" */}
      {hasMore && (
        <div className={styles.showMoreContainer}>
          <button onClick={handleShowMore} className={styles.showMoreButton}>
            Показать ещё ({dashboards.filter(d => !d.isHidden).length - visibleCount})
          </button>
        </div>
      )}

      {/* Кнопка "Показать скрытые" */}
      {hiddenDashboards.length > 0 && (
        <div className={styles.showMoreContainer}>
          <button onClick={toggleShowHidden} className={styles.showMoreButton}>
            Показать скрытые ({hiddenDashboards.length})
          </button>
        </div>
      )}

      {/* Скрытые дашборды */}
      {showHidden && hiddenDashboards.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Скрытые дашборды</h2>
          <div className={styles.dashboardGrid}>
            {hiddenDashboards.map((dashboard) => (
              <div
                key={dashboard.id}
                className={`${styles.dashboardCard} ${styles.hiddenCard}`}
                onClick={(e) => handleCardClick(e, dashboard.id)}
              >
                <div className={styles.cardContent}>
                  {/* Здесь будет содержимое дашборда */}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Контекстное меню */}
      <ContextMenu
        isOpen={contextMenu.isOpen}
        x={contextMenu.x}
        y={contextMenu.y}
        items={contextMenu.dashboardId ? getContextMenuItems(contextMenu.dashboardId) : []}
        onClose={() => setContextMenu({ ...contextMenu, isOpen: false })}
      />
    </div>
  );
};
