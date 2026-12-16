import { site } from './config/site';
import { WhatsappIcon } from './components/icons/WhatsappIcon';
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { useTheme } from './hooks/useTheme';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AnimatedRoutes from './components/layout/AnimatedRoutes';
import { MotionConfig } from 'motion/react';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <div className="min-h-screen selection:bg-brand-gold selection:text-brand-dark">
          <Navbar isDark={isDark} toggleTheme={toggleTheme} />

          <AnimatedRoutes />

          <Footer />

          {/* Floating WhatsApp */}
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact us on WhatsApp"
            className="fixed bottom-8 right-8 z-50 h-14 w-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366] flex items-center justify-center"
          >
            <WhatsappIcon size={32} />
          </a>
        </div>
      </Router>
    </MotionConfig>
  );
}
