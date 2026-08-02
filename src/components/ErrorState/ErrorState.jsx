import React from 'react';
import { Stack, Text, Button } from '@mantine/core';
import { AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

export function ErrorState({ error, message, onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-primary)'
      }}
    >
      <Stack align="center" gap="md" style={{ maxWidth: 400, textAlign: 'center' }}>
        <AlertTriangle size={64} color="#f87171" />
        <Text size="xl" fw={700} c="var(--text-primary)">
          ¡Ups! Algo salió mal
        </Text>
        <Text c="var(--text-secondary)">
          {message || error?.message || "No se pudieron cargar los datos"}
        </Text>
        {onRetry && (
          <Button onClick={onRetry} color="yellow" variant="light" mt="md">
            Intentar de nuevo
          </Button>
        )}
      </Stack>
    </motion.div>
  );
}

export default ErrorState;
