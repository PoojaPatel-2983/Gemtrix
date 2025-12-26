
import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { href: '/', label: 'Home' },
    // { href: '/how-it-works', label: 'How It Works' },
    { href: '/igi', label: 'IGI Certification Search' },
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
    { href: '/diamond', label: 'DIAMOND' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-luxury-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                src="/GEMTRIX_LOGO_Footer.png"
                alt="Gemtrix"
                className='!h-8 sm:!h-9 md:!h-10'
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6 lg:space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`font-montserrat font-medium transition-colors duration-200 text-sm lg:text-base ${isActive(item.href)
                      ? 'text-luxury-900 border-b-2 border-luxury-600'
                      : 'text-luxury-600 hover:text-luxury-900'
                    }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5 sm:h-6 sm:w-6 text-luxury-900" />
              ) : (
                <Menu className="h-5 w-5 sm:h-6 sm:w-6 text-luxury-900" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-luxury-200"
          >
            <div className="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`block font-montserrat font-medium py-2 transition-colors duration-200 text-base ${isActive(item.href) ? 'text-luxury-900' : 'text-luxury-600'
                    }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </header>

      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
      >
        {children}
      </motion.main>

      {/* Footer */}
      <footer className="bg-white border-t border-luxury-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="sm:col-span-2 lg:col-span-2">
              <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                <Link to="/" className="flex items-center space-x-2">
                  <img src="/GEMTRIX_LOGO_Footer.png" alt="Gemtrix" className='!h-10 sm:!h-11 md:!h-12' />
                </Link>
              </div>
              <p className="text-luxury-600 font-montserrat max-w-md text-sm sm:text-base leading-relaxed">
                Convert your 3DM files to GLB format with precision and elegance.
                The premium choice for designers and developers.
              </p>
            </div>

            <div>
              <h3 className="font-playfair font-semibold text-luxury-900 mb-3 sm:mb-4 text-base sm:text-lg">Product</h3>
              <ul className="space-y-2">
                <li><Link to="/how-it-works" className="text-luxury-600 hover:text-luxury-900 font-montserrat text-sm sm:text-base transition-colors">How It Works</Link></li>
                <li><Link to="/about" className="text-luxury-600 hover:text-luxury-900 font-montserrat text-sm sm:text-base transition-colors">About</Link></li>
                <li><Link to="/blog" className="text-luxury-600 hover:text-luxury-900 font-montserrat text-sm sm:text-base transition-colors">Blog</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-playfair font-semibold text-luxury-900 mb-3 sm:mb-4 text-base sm:text-lg">Legal</h3>
              <ul className="space-y-2">
                <li><Link to="/privacy" className="text-luxury-600 hover:text-luxury-900 font-montserrat text-sm sm:text-base transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-luxury-600 hover:text-luxury-900 font-montserrat text-sm sm:text-base transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-luxury-200">
            <p className="text-center text-luxury-500 font-montserrat text-xs sm:text-sm">
              © 2024 Gemtrix. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
