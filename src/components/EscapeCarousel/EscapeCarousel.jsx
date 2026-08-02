import React from 'react';
import { Carousel } from '@mantine/carousel';
import { Text } from '@mantine/core';
import { motion } from 'motion/react';
import EscapeCard from '../EscapeCard/EscapeCard';
import classes from './EscapeCarousel.module.css';
import '@mantine/carousel/styles.css';

export function EscapeCarousel({ rooms, title }) {
  if (!rooms || rooms.length === 0) return null;

  return (
    <motion.div 
      className={classes.container}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {title && (
        <Text component="h2" className={classes.title} mb="md">
          {title}
        </Text>
      )}
      
      <Carousel
        slideSize={{ base: '75%', sm: '38%', md: '26%', lg: '22%' }}
        slideGap="sm"
        loop
        align="start"
        classNames={{
          control: classes.control,
          indicators: classes.indicators
        }}
      >
        {rooms.map((room, index) => (
          <Carousel.Slide key={room.slug || index}>
            <EscapeCard room={room} index={index} compact />
          </Carousel.Slide>
        ))}
      </Carousel>
    </motion.div>
  );
}

export default EscapeCarousel;
