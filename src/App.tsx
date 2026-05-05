/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Packages from './pages/Packages';
import Pralekhan from './pages/Pralekhan';
import Spiritual from './pages/Spiritual';
import Hotels from './pages/Hotels';
import Buses from './pages/Buses';
import GhumakkadBaba from './components/ai/GhumakkadBaba';
import { motion, AnimatePresence } from 'motion/react';
import { AuthProvider } from './lib/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-transparent font-sans text-text-main selection:bg-accent selection:text-black">
          <Navbar />
          
          <main>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/packages" element={<Packages />} />
                <Route path="/hotels" element={<Hotels />} />
                <Route path="/buses" element={<Buses />} />
                <Route path="/spiritual" element={<Spiritual />} />
                <Route path="/pralekhan" element={<Pralekhan />} />
              </Routes>
            </AnimatePresence>
          </main>

          <Footer />
          <GhumakkadBaba />
        </div>
      </Router>
    </AuthProvider>
  );
}
