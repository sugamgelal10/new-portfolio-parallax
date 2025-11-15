import React from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  location: string;
}

const Navbar: React.FC<NavbarProps> = ({ location }) => {
  const navLinks = [
    { name: 'Portfolio', href: '#/' },
    { name: 'Blog', href: '#/blog' },
  ];

  const isActive = (href: string) => {
    if (href === '#/') {
      return location === '#/' || location === '';
    }
    return location.startsWith(href);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-40 bg-black/30 backdrop-blur-md"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a href="#/" className="text-2xl font-bold font-syncopate uppercase tracking-wider text-white">
            SG
          </a>
          <div className="flex items-center space-x-8">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-gray-300 hover:text-cyan-400 transition-colors duration-300 font-medium"
              >
                {link.name}
                {isActive(link.href) && (
                  <motion.div
                    className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-cyan-400"
                    layoutId="underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;