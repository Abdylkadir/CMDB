import { useState } from 'react';
import styles from './HistoryPage.module.css';

interface HistoryEntry {
  id: string;
  responsible: string;
  action: string;
  date: string;
}

const mockHistory: HistoryEntry[] = [
  {
    id: '1',
    responsible: 'Евглевская Г.А.',
    action: 'Назначил новую роль пользователю',
    date: '2025-10-25',
  },
  {
    id: '2',
    responsible: 'Евглевская Г.А.',
    action: 'Добавил импорт таблицы **',
    date: '2025-10-25',
  },
  {
    id: '3',
    responsible: 'Евглевская Г.А.',
    action: 'Удалил CI',
    date: '2025-10-25',
  },
  {
    id: '4',
    responsible: 'Евглевская Г.А.',
    action: 'Удалил дашборд',
    date: '2025-10-25',
  },
];

export const HistoryPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHistory = mockHistory.filter((entry) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      entry.responsible.toLowerCase().includes(searchLower) ||
      entry.action.toLowerCase().includes(searchLower) ||
      entry.date.includes(searchLower)
    );
  });

  return (
    <div className={styles.historyPage}>
      <h1 className={styles.title}>История изменений</h1>

      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Поиск"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
        />
        <span className={styles.searchIcon}><img src="/public/icon/search.svg" alt="Поиск" /></span>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Ответственный</th>
              <th>Действие</th>
              <th>Дата</th>
            </tr>
          </thead>
          <tbody>
            {filteredHistory.map((entry) => (
              <tr key={entry.id}>
                <td>{entry.responsible}</td>
                <td>{entry.action}</td>
                <td>{entry.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
