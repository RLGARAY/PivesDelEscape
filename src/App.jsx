import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import Rankings from './pages/Rankings/Rankings';
import Escapes from './pages/Escapes/Escapes';
import Pendientes from './pages/Pendientes/Pendientes';
import Nosotros from './pages/Nosotros/Nosotros';
import EscapeDetail from './pages/EscapeDetail/EscapeDetail';
import styles from './App.module.css';

function App() {
  const location = useLocation();

  return (
    <div className={styles.layout}>
      <Navbar />
      <main className={styles.main}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/rankings" element={<Rankings />} />
            <Route path="/escapes" element={<Escapes />} />
            <Route path="/pendientes" element={<Pendientes />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/escape/:slug" element={<EscapeDetail />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
