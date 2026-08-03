import React from 'react';
import { Card, Text, Badge, Group } from '@mantine/core';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { DoorOpen, CheckCircle2, XCircle } from 'lucide-react';
import RatingDisplay from '../RatingDisplay/RatingDisplay';
import { useEscapeRoomsContext } from '../../contexts/EscapeRoomsContext';
import { hashColor } from '../../utils/colorHash';
import classes from './EscapeCard.module.css';

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export function EscapeCard({ room, index }) {
  if (!room) return null;
  const { ratingColumns } = useEscapeRoomsContext();

  const tematicas = room.tematicas || [];
  const isSuperada = room.Superada === 'Sí' || room.Superada === true;

  return (
    <motion.div variants={itemVariants} className={classes.motionWrapper}>
      <Card
        component={Link}
        to={`/escape/${room.slug}`}
        shadow="sm"
        padding="sm"
        radius="md"
        className={classes.card}
      >
        <Card.Section className={classes.imagePlaceholder}>
          <div className={classes.gradientBg}>
            <DoorOpen size={28} color="rgba(255,255,255,0.15)" />
          </div>
          <div className={classes.statusBadge}>
            {isSuperada ? (
              <CheckCircle2 size={16} color="#4ade80" />
            ) : (
              <XCircle size={16} color="#f87171" />
            )}
          </div>
        </Card.Section>

        <Group justify="space-between" mt="xs" mb="2">
          <Text fw={700} className={classes.title} lineClamp={1}>{room.Nombre}</Text>
        </Group>

        <Text size="xs" c="dimmed" mb="xs" className={classes.subtitle}>
          {room.Empresa} • {room.Ciudad}
        </Text>

        <Group gap={4} mb="xs">
          {tematicas.map((tematica) => (
            <Badge key={tematica} color={hashColor(tematica)} variant="light" size="xs">
              {tematica}
            </Badge>
          ))}
        </Group>

        <div className={classes.ratings}>
          {ratingColumns.map((col) => {
            if (room[col]) {
              return (
                <RatingDisplay key={col} column={col} value={room[col]} compact showLabel />
              );
            }
            return null;
          })}
        </div>
      </Card>
    </motion.div>
  );
}

export default EscapeCard;
