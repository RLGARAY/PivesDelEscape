import React from 'react';
import { Loader, Stack, Text } from '@mantine/core';
import { motion } from 'motion/react';

export function LoadingState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-primary)'
      }}
    >
      <Stack align="center" gap="md">
        <Loader type="dots" color="yellow" size="xl" />
        <Text c="dimmed" size="lg" fw={500}>
          Cargando escape rooms...
        </Text>
      </Stack>
    </motion.div>
  );
}

export default LoadingState;
