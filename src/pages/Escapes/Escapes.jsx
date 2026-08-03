import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TextInput, SegmentedControl, Select } from '@mantine/core';
import { Search, LayoutGrid, Layers } from 'lucide-react';
import { useEscapeRoomsContext } from '../../contexts/EscapeRoomsContext';
import { EscapeCard } from '../../components/EscapeCard/EscapeCard';
import { GroupedAccordion } from '../../components/GroupedAccordion/GroupedAccordion';
import { LoadingState } from '../../components/LoadingState/LoadingState';
import { ErrorState } from '../../components/ErrorState/ErrorState';
import styles from './Escapes.module.css';

const parseDateDMY = (str) => {
  if (!str || !str.trim()) return 0;
  const parts = str.trim().split('/');
  if (parts.length === 3) {
    const [d, m, y] = parts;
    const ts = Date.parse(`${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`);
    return isNaN(ts) ? 0 : ts;
  }
  const ts = Date.parse(str);
  return isNaN(ts) ? 0 : ts;
};

const gridVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
};

export const Escapes = () => {
  const { data, ratingColumns, loading, error } = useEscapeRoomsContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');  // 'grid' | 'grouped'
  const [groupBy, setGroupBy] = useState('Ciudad');
  const [sortBy, setSortBy] = useState('Nombre');

  const filteredRooms = useMemo(() => {
    if (!data) return [];
    return data
      .filter(r => r.estado === 'jugada')
      .filter(r => r.Nombre?.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => parseDateDMY(b.Fecha) - parseDateDMY(a.Fecha)); // más recientes primero
  }, [data, searchTerm]);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;

  return (
    <motion.div
      className={styles.container}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <TextInput
          placeholder="Buscar..."
          leftSection={<Search size={14} />}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.currentTarget.value)}
          className={styles.search}
          classNames={{ input: styles.searchInput }}
        />

        <SegmentedControl
          size="xs"
          value={viewMode}
          onChange={setViewMode}
          data={[
            { label: <span className={styles.segIcon}><LayoutGrid size={14} /> Cuadrícula</span>, value: 'grid' },
            { label: <span className={styles.segIcon}><Layers size={14} /> Grupos</span>, value: 'grouped' },
          ]}
          classNames={{
            root: styles.segRoot,
            indicator: styles.segIndicator,
            label: styles.segLabel,
          }}
        />

        {viewMode === 'grouped' && (
          <Select
            size="xs"
            placeholder="Agrupar por…"
            data={['Ciudad', 'Temáticas']}
            value={groupBy}
            onChange={v => setGroupBy(v || 'Ciudad')}
            className={styles.groupSelect}
            classNames={{ input: styles.searchInput }}
          />
        )}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {viewMode === 'grid' ? (
          <motion.div
            key="grid"
            className={styles.grid}
            variants={gridVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
          >
            {filteredRooms.map((room, i) => (
              <EscapeCard key={room.slug} room={room} index={i} />
            ))}
            {filteredRooms.length === 0 && (
              <div className={styles.empty}>No hay escapes que coincidan.</div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="grouped"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <GroupedAccordion
              rooms={filteredRooms}
              groupBy={groupBy}
              sortBy={sortBy}
              onGroupByChange={setGroupBy}
              onSortByChange={setSortBy}
              showRatingOptions={true}
              hideGroupSelect
              ratingColumns={ratingColumns}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Escapes;
