import React from 'react';
import ReactDOM from 'react-dom/client';
import { MantineProvider, createTheme } from '@mantine/core';
import { BrowserRouter } from 'react-router-dom';
import { EscapeRoomsProvider } from './contexts/EscapeRoomsContext';
import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';
import './styles/global.css';
import App from './App';

const theme = createTheme({
  fontFamily: 'Inter, sans-serif',
  headings: {
    fontFamily: 'Outfit, sans-serif',
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MantineProvider defaultColorScheme="dark" theme={theme}>
      <BrowserRouter basename="/PivesDelEscape">
        <EscapeRoomsProvider>
          <App />
        </EscapeRoomsProvider>
      </BrowserRouter>
    </MantineProvider>
  </React.StrictMode>
);
