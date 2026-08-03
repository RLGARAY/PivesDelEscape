import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TextInput, SegmentedControl, Select } from '@mantine/core';
import { Search, LayoutGrid, Layers } from 'lucide-react';
import { useEscapeRoomsContext } from '../../contexts/EscapeRoomsContext';
import { EscapeCard } from '../../components/EscapeCard/EscapeCard';
import { GroupedAccordion } from '../../components/GroupedAccordion/GroupedAccordion';
import { LoadingState } from '../../components/LoadingState/LoadingState';
import { ErrorState } from '../../components/ErrorState/ErrorState';
import styles from './Pendientes.module.css';

const gridVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
};

export const Pendientes = () => {
  const { data, ratingColumns, loading, error } = useEscapeRoomsContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [groupBy, setGroupBy] = useState('Ciudad');
  const [sortBy, setSortBy] = useState('Nombre');

  const filteredRooms = useMemo(() => {
    if (!data) return [];
    return data
      .filter(r => r.estado === 'pendiente')
      .filter(r => r.Nombre?.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => (a.Nombre || '').localeCompare(b.Nombre || '')); // alfabético
  }, [data, searchTerm]);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;

  if (!filteredRooms.length && !searchTerm) {
    return (
      <motion.div
        className={styles.container}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className={styles.empty}>
          ¡No hay salas pendientes! Hora de buscar nuevas aventuras 🔍
        </div>
      </motion.div>
    );
  }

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
              showRatingOptions={false}
              hideGroupSelect
              ratingColumns={ratingColumns}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Pendientes;
