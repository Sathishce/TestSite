import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/ui/Navbar';
import { Home } from './pages/Home';
import { ParadoxesPage } from './pages/ParadoxesPage';
import { PerspectivePage } from './pages/PerspectivePage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-on-background font-sans">
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/paradoxes" element={<ParadoxesPage />} />
            <Route path="/perspective" element={<PerspectivePage />} />
          </Routes>
        </main>
        
        <footer className="max-w-container-max mx-auto mt-24 pb-8 pt-8 border-t border-outline-variant text-center text-on-surface-variant font-mono text-label-caps">
          Powered by Stitch Design System & React Canvas
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
