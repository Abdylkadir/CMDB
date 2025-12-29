import { useState } from 'react';
import { AddCIModal } from './AddCIModal';
import { ImportCIModal } from './ImportCIModal';
import { SuccessNotification } from '@/shared/ui/SuccessNotification';
import styles from './CIPage.module.css';

interface ConfigurationItem {
  id: string;
  name: string;
  type: string;
  owner: string;
  status: string;
  ip: string;
  mac: string;
  os: string;
}

const mockData: ConfigurationItem[] = [
  {
    id: '1',
    name: 'Сервер-1',
    type: 'Сервер',
    owner: 'Евглевская Г.А.',
    status: 'Работает',
    ip: '192.168.1.10',
    mac: '00:1A:2B:3C:4D:5E',
    os: 'Ubuntu 20.04'
  },
  {
    id: '2',
    name: 'Сервер-2',
    type: 'База данных',
    owner: 'Евглевская Г.А.',
    status: 'Работает',
    ip: '192.168.1.11',
    mac: '00:1A:2B:3C:4D:5F',
    os: 'CentOS 7'
  },
  {
    id: '3',
    name: 'Сервер-3',
    type: 'Сеть',
    owner: 'Евглевская Г.А.',
    status: 'Остановлен',
    ip: '192.168.1.12',
    mac: '00:1A:2B:3C:4D:60',
    os: 'Ubuntu 22.04'
  },
];

export const CIPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [nameFilter, setNameFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [ownerFilter, setOwnerFilter] = useState('');
  const [selectedCI, setSelectedCI] = useState<ConfigurationItem | null>(null);
  const [isAddCIModalOpen, setIsAddCIModalOpen] = useState(false);
  const [isImportCIModalOpen, setIsImportCIModalOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleClearFilters = () => {
    setNameFilter('');
    setTypeFilter('');
    setOwnerFilter('');
  };

  const filteredData = mockData.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchName = item.name.toLowerCase().includes(nameFilter.toLowerCase());
    const matchType = item.type.toLowerCase().includes(typeFilter.toLowerCase());
    const matchOwner = item.owner.toLowerCase().includes(ownerFilter.toLowerCase());
    
    return matchSearch && matchName && matchType && matchOwner;
  });

  return (
    <div className={styles.ciPage}>
      <div className={styles.mainContent}>
        <div className={styles.header}>
          <h1 className={styles.title}>CI</h1>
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
        </div>

        <h2 className={styles.subtitle}>Configuration Items</h2>

        <div className={styles.filtersRow}>
  <input
    type="text"
    placeholder="Название"
    value={nameFilter}
    onChange={(e) => setNameFilter(e.target.value)}
    className={styles.filterInput}
  />
  <input
    type="text"
    placeholder="Тип"
    value={typeFilter}
    onChange={(e) => setTypeFilter(e.target.value)}
    className={styles.filterInput}
  />
  <input
    type="text"
    placeholder="Владелец"
    value={ownerFilter}
    onChange={(e) => setOwnerFilter(e.target.value)}
    className={styles.filterInput}
  />
  
  <button onClick={handleClearFilters} className={styles.clearButton}>
    Очистить фильтры
  </button>
  
  <div className={styles.rightButtons}>
    <button 
      className={styles.actionButton}
      onClick={() => setIsImportCIModalOpen(true)}
    >
      Импорт CI
    </button>
    <button 
      className={styles.actionButton}
      onClick={() => setIsAddCIModalOpen(true)}
    >
      Добавить CI
    </button>
  </div>
</div>


        <div className={styles.contentWrapper}>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Название</th>
                  <th>Тип</th>
                  <th>Владелец</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedCI(item)}
                    className={selectedCI?.id === item.id ? styles.selectedRow : ''}
                  >
                    <td>{item.name}</td>
                    <td>{item.type}</td>
                    <td>{item.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {selectedCI && (
            <div className={styles.detailPanel}>
              <h3 className={styles.detailTitle}>{selectedCI.name}</h3>
              
              <div className={styles.detailGroup}>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Тип</span>
                  <span className={styles.detailValue}>{selectedCI.type}</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Владелец</span>
                  <span className={styles.detailValue}>{selectedCI.owner}</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Статус</span>
                  <span className={styles.detailValue}>{selectedCI.status}</span>
                </div>
                
                {/* Разделитель после Статус */}
                <div className={styles.detailDivider}></div>
                
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>IP</span>
                  <span className={styles.detailValue}>{selectedCI.ip}</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>MAC</span>
                  <span className={styles.detailValue}>{selectedCI.mac}</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>ОС</span>
                  <span className={styles.detailValue}>{selectedCI.os}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <AddCIModal 
        isOpen={isAddCIModalOpen}
        onClose={() => setIsAddCIModalOpen(false)}
        onSuccess={() => setShowSuccess(true)}
      />

      <ImportCIModal 
        isOpen={isImportCIModalOpen}
        onClose={() => setIsImportCIModalOpen(false)}
      />

      <SuccessNotification 
        isOpen={showSuccess}
        message="CI успешно добавлена!"
        onClose={() => setShowSuccess(false)}
      />
    </div>
  );
};
