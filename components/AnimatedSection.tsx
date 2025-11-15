
import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
}

const AnimatedSection: React.FC<AnimatedSectionProps> = ({ children, className = '' }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 75 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`py-20 sm:py-28 px-6 lg:px-8 ${className}`}
    >
      <div className="max-w-4xl mx-auto">
        {children}
      </div>
    </motion.section>
  );
};

export default AnimatedSection;
