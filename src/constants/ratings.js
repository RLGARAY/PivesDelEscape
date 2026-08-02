export const RATING_COLUMNS = [
  'Ambientación',
  'Dificultad',
  'Actores',
  'Originalidad',
  'Puzles',
  'GM',
  'Tecnología',
  'Inmersión',
  'Fluidez'
];

export const isNumericRating = (val) => {
  if (val === null || val === undefined || val === '') return false;
  const num = Number(val);
  return !isNaN(num);
};

export const getRatingValue = (room, column) => {
  const val = room[column];
  if (isNumericRating(val)) {
    return Number(val);
  }
  return null;
};

export const getAverageRating = (room) => {
  let sum = 0;
  let count = 0;
  for (const col of RATING_COLUMNS) {
    const val = getRatingValue(room, col);
    if (val !== null) {
      sum += val;
      count++;
    }
  }
  return count > 0 ? Number((sum / count).toFixed(2)) : 0;
};
