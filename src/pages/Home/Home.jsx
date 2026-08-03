import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { useEscapeRoomsContext } from '../../contexts/EscapeRoomsContext';
import { EscapeCarousel } from '../../components/EscapeCarousel/EscapeCarousel';
import { LoadingState } from '../../components/LoadingState/LoadingState';
import { ErrorState } from '../../components/ErrorState/ErrorState';
import { Play, Clock, Percent, Tag } from 'lucide-react';
import styles from './Home.module.css';

export const Home = () => {
  const { data, loading, error } = useEscapeRoomsContext();

  const stats = useMemo(() => {
    if (!data) return { jugadas: 0, pendientes: 0, tasaEscape: '—', tematicaFavorita: '—' };

    const jugadas = data.filter(r => r.estado === 'jugada');
    const pendientes = data.filter(r => r.estado === 'pendiente');

    // Tasa de escape: % de salas con Superada === 'Sí'
    const superadas = jugadas.filter(r => r.Superada === 'Sí' || r.Superada === true).length;
    const tasaEscape = jugadas.length > 0
      ? Math.round((superadas / jugadas.length) * 100) + '%'
      : '—';

    // Temática favorita: la más repetida entre las jugadas
    const counts = {};
    jugadas.forEach(r => {
      r.tematicas?.forEach(t => {
        counts[t] = (counts[t] || 0) + 1;
      });
    });
    const tematicaFavorita = Object.keys(counts).length > 0
      ? Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]
      : '—';

    return { jugadas: jugadas.length, pendientes: pendientes.length, tasaEscape, tematicaFavorita };
  }, [data]);

  const carousels = useMemo(() => {
    if (!data) return [];

    // Parses DD/MM/YYYY → timestamp. Rooms with no date go to the end (ts = 0).
    const parseDateDMY = (str) => {
      if (!str || !str.trim()) return 0;
      const parts = str.trim().split('/');
      if (parts.length === 3) {
        const [d, m, y] = parts;
        const ts = Date.parse(`${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`);
        return isNaN(ts) ? 0 : ts;
      }
      // Fallback: try native parse (handles ISO and other formats)
      const ts = Date.parse(str);
      return isNaN(ts) ? 0 : ts;
    };

    const jugadas = data.filter(r => r.estado === 'jugada');
    const latest = [...jugadas]
      .sort((a, b) => parseDateDMY(b.Fecha) - parseDateDMY(a.Fecha))
      .slice(0, 10);

    const themeCounts = {};
    jugadas.forEach(room => {
      room.tematicas?.forEach(t => {
        themeCounts[t] = (themeCounts[t] || 0) + 1;
      });
    });

    const themeCarousels = Object.keys(themeCounts)
      .filter(t => themeCounts[t] >= 3)
      .map(t => ({
        title: `Especial ${t}`,
        rooms: jugadas.filter(r => r.tematicas?.includes(t))
      }));

    return [
      { title: 'Últimas reseñas', rooms: latest },
      ...themeCarousels
    ];
  }, [data]);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error.message} />;

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className={styles.homeContainer}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <section className={styles.hero}>
        <motion.h1 variants={itemVariants} className={styles.title}>
          Pives del Escape
        </motion.h1>
        <motion.p variants={itemVariants} className={styles.subtitle}>
          Reseñas, rankings y opiniones de nuestro equipo de escape rooms
        </motion.p>
      </section>

      <motion.section variants={itemVariants} className={styles.statsBar}>
        <div className={styles.statCard}>
          <Play size={22} className={styles.statIcon} />
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.jugadas}</span>
            <span className={styles.statLabel}>Salas Jugadas</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <Clock size={22} className={styles.statIcon} />
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.pendientes}</span>
            <span className={styles.statLabel}>Pendientes</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <Percent size={22} className={styles.statIcon} />
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.tasaEscape}</span>
            <span className={styles.statLabel}>Tasa de Escape</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <Tag size={22} className={styles.statIcon} />
          <div className={styles.statInfo}>
            <span className={`${styles.statValue} ${styles.statValueSm}`}>{stats.tematicaFavorita}</span>
            <span className={styles.statLabel}>Temática Favorita</span>
          </div>
        </div>
      </motion.section>

      <motion.section variants={itemVariants} className={styles.carouselsSection}>
        {carousels.map((carousel, idx) => (
          <EscapeCarousel 
            key={idx} 
            title={carousel.title} 
            rooms={carousel.rooms} 
          />
        ))}
      </motion.section>
    </motion.div>
  );
};

export default Home;
