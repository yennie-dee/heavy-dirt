import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, HardHat } from 'lucide-react';
import { cn } from '@/lib/utils';
const navLinks = [
  { to: '/', text: 'Home' },
  { to: '/services', text: 'What We Do' },
  { to: '/work', text: 'The Work' },
  { to: '/contact', text: 'Get A Quote' },
];
const NavItem = ({ to, text, onClick }: { to: string; text: string; onClick?: () => void }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      cn(
        'block md:inline-block text-2xl md:text-xl font-black uppercase tracking-tighter transition-colors duration-200 px-4 py-2',
        isActive
          ? 'bg-[#FF4500] text-black'
          : 'text-black hover:bg-black/10'
      )
    }
  >
    {text}
  </NavLink>
);
export function BrutalistLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  return (
    <div className="bg-[#F0F0F0] min-h-screen flex flex-col font-sans text-black">
      <header className="sticky top-0 z-50 bg-[#F0F0F0] border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 md:h-24">
            <NavLink to="/" className="flex items-center gap-3">
              <HardHat className="w-8 h-8 md:w-10 md:h-10 text-[#FF4500]" />
              <span className="text-xl md:text-2xl font-black uppercase tracking-tighter">
                Glenn's Iron & Earth
              </span>
            </NavLink>
            <nav className="hidden md:flex items-center space-x-2">
              {navLinks.map((link) => (
                <NavItem key={link.to} to={link.to} text={link.text} />
              ))}
            </nav>
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="p-2 border-2 border-black focus:outline-none focus:ring-2 focus:ring-black"
                aria-label="Toggle menu"
              >
                <Menu className="h-8 w-8" />
              </button>
            </div>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: '0%' }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 bg-[#F0F0F0] z-50 flex flex-col items-center justify-center md:hidden"
          >
            <button
              onClick={toggleMenu}
              className="absolute top-6 right-4 p-2 border-2 border-black focus:outline-none focus:ring-2 focus:ring-black"
              aria-label="Close menu"
            >
              <X className="h-8 w-8" />
            </button>
            <nav className="flex flex-col items-center space-y-8">
              {navLinks.map((link) => (
                <NavItem key={link.to} to={link.to} text={link.text} onClick={toggleMenu} />
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer className="bg-black text-[#F0F0F0] border-t-4 border-[#FF4500]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-8 md:space-y-0">
            <div className="space-y-2">
              <h3 className="text-3xl font-black uppercase tracking-tighter">
                Ready to Move Earth?
              </h3>
              <p className="text-lg text-white/70">
                Contact Glenn for a free, no-obligation quote.
              </p>
            </div>
            <div className="text-lg font-medium">
              <p>Built with ❤️ at Cloudflare</p>
              <p>&copy; {new Date().getFullYear()} Glenn's Iron & Earth. All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}