export const isNumericRating = (val) => {
  if (val === null || val === undefined || val === '') return false;
  const num = Number(val);
  return !isNaN(num);
};

export const getRatingValue = (room, column) => {
  const val = room[column];
  if (isNumericRating(val)) return Number(val);
  return null;
};

/**
 * Media de todas las columnas de valoración de una sala.
 * @param {object} room
 * @param {string[]} columns — columnas detectadas dinámicamente (requerido)
 */
export const getAverageRating = (room, columns) => {
  if (!columns || !columns.length) return 0;
  let sum = 0;
  let count = 0;
  for (const col of columns) {
    const val = getRatingValue(room, col);
    if (val !== null) { sum += val; count++; }
  }
  return count > 0 ? Number((sum / count).toFixed(2)) : 0;
};
