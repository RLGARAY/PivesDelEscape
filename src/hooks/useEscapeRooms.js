import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { slugify } from '../utils/slugify';

const CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQviy_2zVKbzqITVnxTOLb-cxzv8hcQTfI7q95RPk79Hkj6Q2_emI3kSMQGl8G3m1hEfbLvK12zcksm/pub?gid=1189572995&single=true&output=csv';

export function useEscapeRooms() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Papa.parse(CSV_URL, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const enrichedData = results.data.map(room => {
            const estado = room.Fecha ? 'jugada' : 'pendiente';
            const tematicas = room['Temáticas']
              ? room['Temáticas'].split(/[,/]/).map(t => t.trim()).filter(Boolean)
              : [];
            const slug = slugify(room.Nombre || '');

            return {
              ...room,
              estado,
              tematicas,
              slug
            };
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

  return { data, loading, error };
}
