import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Info, Trophy, ChevronDown } from 'lucide-react';
import teamMembers from '../../data/team.json';
import styles from './Nosotros.module.css';

const MEDALS = ['🥇', '🥈', '🥉', '4.', '5.'];

export const Nosotros = () => {
  const [expanded, setExpanded] = useState(null);

  const toggle = (id) => setExpanded(prev => prev === id ? null : id);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className={styles.container}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className={styles.header}>
        <h1 className={styles.title}>Nosotros</h1>
        <p className={styles.subtitle}>Conoce al equipo Pives del Escape</p>
      </div>

      <motion.p variants={itemVariants} className={styles.intro}>
        Somos un grupo de 6 amigos apasionados por los escape rooms con sede en Valencia y Cuenca.
        Lo que empezó como una afición ocasional se ha convertido en nuestra gran pasión.
        Hemos recorrido numerosas salas, descifrado innumerables enigmas y escapado
        de las situaciones más difíciles.
      </motion.p>

      <motion.div variants={itemVariants} className={styles.teamGrid}>
        {teamMembers.map(member => {
          const isOpen = expanded === member.id;
          const hasTop5 = member.top5 && member.top5.length > 0;

          return (
            <motion.div
              key={member.id}
              className={`${styles.memberCard} ${isOpen ? styles.memberCardOpen : ''}`}
              layout
              transition={{ layout: { duration: 0.3, ease: 'easeInOut' } }}
            >
              {/* Header — always visible */}
              <button
                className={styles.memberHeader}
                onClick={() => hasTop5 && toggle(member.id)}
                aria-expanded={isOpen}
                style={{ cursor: hasTop5 ? 'pointer' : 'default' }}
              >
                <div className={styles.avatarPlaceholder}>
                  <User size={40} className={styles.userIcon} />
                </div>
                <div className={styles.memberInfo}>
                  <h3 className={styles.memberName}>{member.name}</h3>
                  <p className={styles.memberRole}>{member.role}</p>
                </div>
                {hasTop5 && (
                  <motion.div
                    className={styles.chevron}
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ChevronDown size={16} />
                  </motion.div>
                )}
              </button>

              {/* Top 5 — animated expand */}
              <AnimatePresence initial={false}>
                {isOpen && hasTop5 && (
                  <motion.div
                    key="top5"
                    className={styles.top5Section}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className={styles.top5Divider} />
                    <div className={styles.top5Header}>
                      <Trophy size={13} className={styles.trophyIcon} />
                      <span>Top 5 personal</span>
                    </div>
                    <ol className={styles.top5List}>
                      {member.top5.slice(0, 5).map((sala, i) => (
                        <motion.li
                          key={i}
                          className={styles.top5Item}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05, duration: 0.2 }}
                        >
                          <span className={styles.top5Medal}>{MEDALS[i]}</span>
                          <span className={styles.top5Name}>{sala}</span>
                        </motion.li>
                      ))}
                    </ol>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div variants={itemVariants} className={styles.aboutSection}>
        <div className={styles.aboutHeader}>
          <Info size={22} className={styles.infoIcon} />
          <h2>¿Qué es esta web?</h2>
        </div>
        <p className={styles.aboutText}>
          Pives del Escape es nuestro rincón personal para documentar nuestras aventuras.
          Aquí compartimos nuestras reseñas sinceras, organizamos nuestros rankings por
          categorías y llevamos la cuenta de todas las salas que nos quedan por jugar.
          Esperamos que nuestras valoraciones puedan ayudar a otros escapistas a encontrar
          su próximo gran desafío.
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Nosotros;
