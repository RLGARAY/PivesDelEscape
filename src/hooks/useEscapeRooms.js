import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { slugify } from '../utils/slugify';

const CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQviy_2zVKbzqITVnxTOLb-cxzv8hcQTfI7q95RPk79Hkj6Q2_emI3kSMQGl8G3m1hEfbLvK12zcksm/pub?gid=1189572995&single=true&output=csv';

// Columnas estructurales que nunca son valoraciones
const STRUCTURAL_COLUMNS = new Set([
  'Nombre', 'Empresa', 'Ciudad', 'Temáticas', 'Fecha', 'Superada', 'Reseña'
]);

/**
 * Detecta qué columnas contienen valoraciones numéricas examinando los datos.
 * Una columna es de valoración si:
 *   - No está en STRUCTURAL_COLUMNS
 *   - Al menos el 30% de sus valores no vacíos son números
 */
function detectRatingColumns(rows) {
  if (!rows.length) return [];
  const keys = Object.keys(rows[0]).filter(k => !STRUCTURAL_COLUMNS.has(k));

  return keys.filter(key => {
    const nonEmpty = rows.map(r => r[key]).filter(v => v !== '' && v != null);
    if (!nonEmpty.length) return false;
    const numericCount = nonEmpty.filter(v => !isNaN(Number(v))).length;
    return numericCount / nonEmpty.length >= 0.3;
  });
}

export function useEscapeRooms() {
  const [data, setData] = useState([]);
  const [ratingColumns, setRatingColumns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Papa.parse(CSV_URL, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const rows = results.data;

          // Detectar columnas de valoración antes de enriquecer
          const detectedColumns = detectRatingColumns(rows);
          setRatingColumns(detectedColumns);

          const enrichedData = rows.map(room => {
            const estado = room.Fecha ? 'jugada' : 'pendiente';
            const tematicas = room['Temáticas']
              ? room['Temáticas'].split(/[,/]/).map(t => t.trim()).filter(Boolean)
              : [];
            const slug = slugify(room.Nombre || '');

            return { ...room, estado, tematicas, slug };
          });

          setData(enrichedData);
          setLoading(false);
        } catch (err) {
          setError(err.message);
          setLoading(false);
        }
      },
      error: (err) => {
        setError(err.message);
        setLoading(false);
      }
    });
  }, []);

  return { data, ratingColumns, loading, error };
}
