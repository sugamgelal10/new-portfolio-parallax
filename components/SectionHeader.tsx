import React from 'react';
import AnimatedText from './AnimatedText';

interface SectionHeaderProps {
  title: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title }) => {
  return (
    <div className="font-syncopate text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16 uppercase tracking-widest text-cyan-300">
      <AnimatedText text={title} />
    </div>
  );
};

export default SectionHeader;