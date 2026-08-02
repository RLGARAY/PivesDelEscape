import React from 'react';
import { motion } from 'motion/react';
import { Key } from 'lucide-react';
import { Badge } from '@mantine/core';
import { isNumericRating } from '../../constants/ratings';
import { hashColor } from '../../utils/colorHash';
import classes from './RatingDisplay.module.css';

export function RatingDisplay({ column, value, showLabel = true, compact = false }) {
  if (value === null || value === undefined || value === '') return null;

  const isNumeric = isNumericRating(value);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0 },
    show: { opacity: 1, scale: 1 }
  };

  if (isNumeric) {
    const ratingNum = Number(value);
    if (isNaN(ratingNum)) return null;
    const keys = Array.from({ length: Math.round(ratingNum) }, (_, i) => i);
    
    return (
      <div className={`${classes.container} ${compact ? classes.compact : ''}`}>
        {showLabel && <span className={classes.label}>{column}:</span>}
        <motion.div 
          className={classes.keysContainer}
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {keys.map((i) => (
            <motion.div key={i} variants={itemVariants}>
              <Key size={compact ? 14 : 18} color="#FFD700" className={classes.keyIcon} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`${classes.container} ${compact ? classes.compact : ''}`}>
      {showLabel && <span className={classes.label}>{column}:</span>}
      <Badge color={hashColor(value)} variant="light" size={compact ? "sm" : "md"}>
        {value}
      </Badge>
    </div>
  );
}

export default RatingDisplay;
