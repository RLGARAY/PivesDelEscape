import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useEscapeRooms } from '../../hooks/useEscapeRooms';
import { LoadingState } from '../../components/LoadingState/LoadingState';
import { ErrorState } from '../../components/ErrorState/ErrorState';
import { RatingDisplay } from '../../components/RatingDisplay/RatingDisplay';
import { RATING_COLUMNS } from '../../constants/ratings';
import { ArrowLeft, DoorOpen, Calendar, MapPin, Building } from 'lucide-react';
import styles from './EscapeDetail.module.css';

export const EscapeDetail = () => {
  const { slug } = useParams();
  const { data, loading, error } = useEscapeRooms();

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error.message} />;

  const room = data?.find(r => r.slug === slug);

  if (!room) {
    return (
      <div className={styles.notFound}>
        <h2>Sala no encontrada</h2>
        <p>Parece que este escape room no existe o se ha movido.</p>
        <Link to="/rankings" className={styles.backButton}>
          <ArrowLeft size={20} /> Volver a Rankings
        </Link>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className={styles.detailContainer}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className={styles.topBar}>
        <Link to="/rankings" className={styles.backButton}>
          <ArrowLeft size={20} /> Volver
        </Link>
      </motion.div>

      <motion.div variants={itemVariants} className={styles.header}>
        <div className={styles.imagePlaceholder}>
          <DoorOpen size={64} className={styles.doorIcon} />
        </div>
        <div className={styles.headerInfo}>
          <h1 className={styles.title}>{room.Nombre}</h1>
          <div className={styles.metaData}>
            <span className={styles.metaItem}><Building size={16} /> {room.Empresa}</span>
            <span className={styles.metaItem}><MapPin size={16} /> {room.Ciudad}</span>
          </div>
          <div className={styles.badges}>
            {room.tematicas?.map(t => (
              <span key={t} className={styles.badge}>{t}</span>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className={styles.statusSection}>
        <div className={styles.statusCard}>
          <Calendar size={20} />
          <span>Jugado el {room.Fecha || 'Fecha desconocida'}</span>
        </div>
        <div className={`${styles.statusCard} ${room.Superada === 'Sí' ? styles.success : room.Superada === 'No' ? styles.failure : ''}`}>
          <span>{room.Superada === 'Sí' ? '¡Superada!' : room.Superada === 'No' ? 'No superada' : 'Pendiente'}</span>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className={styles.ratingsSection}>
        <h2 className={styles.sectionTitle}>Valoraciones</h2>
        <div className={styles.ratingsGrid}>
          {RATING_COLUMNS.map(col => (
            room[col] ? (
              <div key={col} className={styles.ratingWrapper}>
                <span className={styles.ratingLabel}>{col}</span>
                <RatingDisplay column={col} value={room[col]} showLabel={false} compact={false} />
              </div>
            ) : null
          ))}
        </div>
      </motion.div>

      {room.Reseña && (
        <motion.div variants={itemVariants} className={styles.reviewSection}>
          <h2 className={styles.sectionTitle}>Nuestra Opinión</h2>
          <div className={styles.reviewText}>
            {room.Reseña.split('\n').map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default EscapeDetail;
