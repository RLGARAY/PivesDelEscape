import React, { useMemo } from 'react';
import { Accordion, Select, Group, Badge, Text } from '@mantine/core';
import { motion } from 'motion/react';
import EscapeCard from '../EscapeCard/EscapeCard';
import { getAverageRating } from '../../constants/ratings';
import classes from './GroupedAccordion.module.css';

export function GroupedAccordion({
  rooms = [],
  groupBy,
  sortBy,
  onGroupByChange,
  onSortByChange,
  showRatingOptions = true,
  hideGroupSelect = false,
  ratingColumns = [],
}) {
  const groupByOptions = [
    { value: 'Ciudad', label: 'Ciudad' },
    { value: 'Temáticas', label: 'Temáticas' },
    ...(showRatingOptions ? ratingColumns.map(col => ({ value: col, label: col })) : [])
  ];

  const groupedRooms = useMemo(() => {
    const groups = {};

    rooms.forEach(room => {
      let keys = [];
      if (groupBy === 'Temáticas') {
        keys = room.tematicas && room.tematicas.length > 0 ? room.tematicas : ['Sin Temática'];
      } else {
        keys = [room[groupBy] || `Sin ${groupBy}`];
      }

      keys.forEach(key => {
        if (!groups[key]) groups[key] = [];
        groups[key].push(room);
      });
    });

    return Object.entries(groups)
      .map(([key, items]) => ({
        key,
        items: items.sort((a, b) => {
          if (sortBy === 'Nombre') return (a.Nombre || '').localeCompare(b.Nombre || '');
          return 0;
        })
      }))
      .sort((a, b) => a.key.localeCompare(b.key));
  }, [rooms, groupBy, sortBy]);

  const cardVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
  };

  return (
    <div className={classes.container}>
      {/* Only show group selector if parent hasn't hidden it */}
      {!hideGroupSelect && (
        <Group className={classes.controls} mb="md">
          <Select
            label="Agrupar por"
            data={groupByOptions}
            value={groupBy}
            onChange={onGroupByChange}
            size="sm"
            classNames={{ input: classes.input, dropdown: classes.dropdown }}
          />
        </Group>
      )}

      {/* Accordion — NO AnimatePresence wrapper; Mantine handles its own open/close animation */}
      <Accordion
        multiple
        defaultValue={groupedRooms.map(g => g.key)}
        variant="separated"
        classNames={{
          item: classes.accordionItem,
          control: classes.accordionControl,
          panel: classes.accordionPanel,
          chevron: classes.accordionChevron,
        }}
      >
        {groupedRooms.map(group => (
          <Accordion.Item key={group.key} value={group.key}>
            <Accordion.Control>
              <Group justify="space-between" pr="md">
                <Text fw={600} className={classes.groupTitle}>{group.key}</Text>
                <Group gap="xs">
                  {ratingColumns.includes(groupBy) && (
                    <Badge color="yellow" variant="light" size="sm">
                      {(group.items.reduce((s, r) => s + getAverageRating(r, ratingColumns), 0) / group.items.length).toFixed(1)}
                    </Badge>
                  )}
                  <Badge color="gray" variant="outline" size="sm">
                    {group.items.length}
                  </Badge>
                </Group>
              </Group>
            </Accordion.Control>
            <Accordion.Panel>
              <motion.div
                className={classes.grid}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
              >
                {group.items.map((room, idx) => (
                  <EscapeCard key={room.slug || idx} room={room} index={idx} />
                ))}
              </motion.div>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  );
}

export default GroupedAccordion;
