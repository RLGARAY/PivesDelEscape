export function stringToColor(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h = hash % 360;
  const s = 65 + (hash % 15);
  const l = 55 + (hash % 10);
  
  return `hsl(${h}, ${s}%, ${l}%)`;
}

// Alias for backwards compatibility
export const hashColor = stringToColor;

