import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { useEscapeRoomsContext } from '../../contexts/EscapeRoomsContext';
import { LoadingState } from '../../components/LoadingState/LoadingState';
import { ErrorState } from '../../components/ErrorState/ErrorState';
import { getRatingValue, getAverageRating } from '../../constants/ratings';
import styles from './Rankings.module.css';

// Temáticas que tienen su propia tabla
const THEMED_RANKINGS = [
  { key: 'terror',   label: 'Terror',   match: r => r.tematicas?.some(t => /terror/i.test(t)) },
  { key: 'tension',  label: 'Tensión',  match: r => r.tematicas?.some(t => /tens[ií]on/i.test(t)) },
  { key: 'aventura', label: 'Aventura', match: r => r.tematicas?.some(t => /aventura/i.test(t)) },
];

function avg(rooms, col) {
  const vals = rooms.map(r => getRatingValue(r, col)).filter(v => v !== null);
  if (!vals.length) return null;
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

function RankingTable({ rooms, ratingColumns }) {
  if (!rooms.length) {
    return (
      <div className={styles.empty}>
        No hay salas con valoraciones en esta categoría.
      </div>
    );
  }

  // Sort by global average desc
  const sorted = [...rooms]
    .map(r => ({ ...r, _avg: getAverageRating(r, ratingColumns) }))
    .sort((a, b) => b._avg - a._avg);

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.thPos}>#</th>
            <th className={styles.thName}>Sala</th>
            {ratingColumns.map(col => (
              <th key={col} className={styles.thRating} title={col}>
                {col.length > 5 ? col.slice(0, 4) + '.' : col}
              </th>
            ))}
            <th className={styles.thAvg}>Media</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((room, i) => (
            <motion.tr
              key={room.slug}
              className={`${styles.row} ${i % 2 === 0 ? styles.rowEven : ''}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03, duration: 0.25 }}
            >
              <td className={styles.tdPos}>
                {i === 0 && <span className={styles.medal}>🥇</span>}
                {i === 1 && <span className={styles.medal}>🥈</span>}
                {i === 2 && <span className={styles.medal}>🥉</span>}
                {i > 2 && <span className={styles.pos}>{i + 1}</span>}
              </td>
              <td className={styles.tdName}>
                <span className={styles.roomName}>{room.Nombre}</span>
                <span className={styles.roomMeta}>{room.Empresa} · {room.Ciudad}</span>
              </td>
              {ratingColumns.map(col => {
                const val = getRatingValue(room, col);
                return (
                  <td key={col} className={styles.tdRating}>
                    {val !== null ? (
                      <span
                        className={styles.ratingCell}
                        style={{ '--score': val / 10 }}
                      >
                        {val}
                      </span>
                    ) : (
                      <span className={styles.noVal}>—</span>
                    )}
                  </td>
                );
              })}
              <td className={styles.tdAvg}>
                <span
                  className={styles.avgCell}
                  style={{ '--score': room._avg / 10 }}
                >
                  {room._avg.toFixed(1)}
                </span>
              </td>
            </motion.tr>
          ))}
        </tbody>
        <tfoot>
          <tr className={styles.footRow}>
            <td colSpan={2} className={styles.footLabel}>Media del grupo</td>
            {ratingColumns.map(col => {
              const colAvg = avg(rooms, col);
              return (
                <td key={col} className={styles.footVal}>
                  {colAvg !== null ? colAvg.toFixed(1) : '—'}
                </td>
              );
            })}
            <td className={styles.footAvgVal}>
              {(rooms.reduce((s, r) => s + getAverageRating(r, ratingColumns), 0) / rooms.length).toFixed(1)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export const Rankings = () => {
  const { data, ratingColumns, loading, error } = useEscapeRoomsContext();
  const [activeTab, setActiveTab] = useState('global');

  const playedRooms = useMemo(() => {
    if (!data) return [];
    return data.filter(r => r.estado === 'jugada' && getAverageRating(r, ratingColumns) > 0);
  }, [data, ratingColumns]);

  const tabs = useMemo(() => [
    { key: 'global', label: 'Global', rooms: playedRooms },
    ...THEMED_RANKINGS.map(t => ({
      key: t.key,
      label: t.label,
      rooms: playedRooms.filter(t.match),
    })),
  ], [playedRooms]);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;

  const activeRooms = tabs.find(t => t.key === activeTab)?.rooms ?? [];

  return (
    <motion.div
      className={styles.container}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Tab bar */}
      <div className={styles.tabs} role="tablist">
        {tabs.map(tab => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={activeTab === tab.key}
            className={`${styles.tab} ${activeTab === tab.key ? styles.tabActive : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
            <span className={styles.tabCount}>{tab.rooms.length}</span>
          </button>
        ))}
      </div>

      {/* Table */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        <RankingTable rooms={activeRooms} ratingColumns={ratingColumns} />
      </motion.div>
    </motion.div>
  );
};

export default Rankings;
