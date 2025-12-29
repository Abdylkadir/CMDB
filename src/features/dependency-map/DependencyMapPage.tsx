import { useState } from 'react';
import styles from './DependencyMapPage.module.css';

interface CINode {
  id: string;
  name: string;
  x: number;
  y: number;
}

interface Dependency {
  from: string;
  to: string;
}

const mockNodes: CINode[] = [
  { id: '1', name: 'CI', x: 240, y: 50 },
  { id: '2', name: 'CI', x: 450, y: 50 },
  { id: '3', name: 'CI', x: 660, y: 50 },
  { id: '4', name: 'CI', x: 240, y: 250 },
  { id: '5', name: 'CI', x: 450, y: 250 },
  { id: '6', name: '1 CI-1', x: 660, y: 250 },
];

const mockDependencies: Dependency[] = [
  { from: '1', to: '4' },
  { from: '2', to: '5' },
  { from: '3', to: '5' },
  { from: '3', to: '6' },
  { from: '5', to: '6' },
];

export const DependencyMapPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNode, setSelectedNode] = useState<string | null>('6');

  const filteredNodes = mockNodes.filter((node) =>
    node.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getArrowPath = (from: CINode, to: CINode): string => {
    const startX = from.x + 60;
    const startY = from.y + 50;
    const endX = to.x + 60;
    const endY = to.y;

    return `M ${startX} ${startY} L ${endX} ${endY}`;
  };

  return (
    <div className={styles.dependencyMapPage}>
      <h1 className={styles.title}>Карта зависимостей</h1>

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

      <div className={styles.mapContainer}>
        <svg className={styles.svg}>
          {/* Определение стрелки */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="10"
              refX="8"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 10 3, 0 6" fill="#000000" />
            </marker>
          </defs>

          {/* Линии зависимостей со стрелками */}
          {mockDependencies.map((dep, index) => {
            const fromNode = mockNodes.find((n) => n.id === dep.from);
            const toNode = mockNodes.find((n) => n.id === dep.to);
            if (!fromNode || !toNode) return null;

            return (
              <path
                key={index}
                d={getArrowPath(fromNode, toNode)}
                stroke="#000000"
                strokeWidth="2"
                fill="none"
                markerEnd="url(#arrowhead)"
              />
            );
          })}
        </svg>

        {/* CI узлы */}
        {filteredNodes.map((node) => (
          <div
            key={node.id}
            className={`${styles.ciNode} ${
              selectedNode === node.id ? styles.selectedNode : ''
            }`}
            style={{ left: node.x, top: node.y }}
            onClick={() => setSelectedNode(node.id)}
          >
            <span className={styles.nodeLabel}>{node.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
