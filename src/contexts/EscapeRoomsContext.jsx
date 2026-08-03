import { createContext, useContext } from 'react';
import { useEscapeRooms } from '../hooks/useEscapeRooms';

const EscapeRoomsContext = createContext({
  data: [],
  ratingColumns: [],
  loading: true,
  error: null,
});

/**
 * Provee datos y columnas de valoración a toda la app.
 * Wrappea la app una sola vez → una sola llamada al CSV.
 */
export function EscapeRoomsProvider({ children }) {
  const value = useEscapeRooms();
  return (
    <EscapeRoomsContext.Provider value={value}>
      {children}
    </EscapeRoomsContext.Provider>
  );
}

/** Hook de consumo — usar en páginas y componentes en lugar de useEscapeRooms */
export function useEscapeRoomsContext() {
  return useContext(EscapeRoomsContext);
}
