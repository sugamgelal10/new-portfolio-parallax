import React from 'react';
import { motion, Variants } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import SectionHeader from './SectionHeader';
import { ExperienceData } from '../data';

interface ExperienceProps {
  experience: ExperienceData;
}

const Experience: React.FC<ExperienceProps> = ({ experience }) => {
  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <AnimatedSection className="bg-[#111111]">
      <SectionHeader title="Experience" />
      <motion.div 
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="bg-[#1a1a1a] rounded-lg shadow-lg overflow-hidden border border-gray-700/50 p-8"
      >
        <div className="flex justify-between items-start flex-col sm:flex-row">
          <div>
            <h3 className="text-2xl font-bold text-cyan-300">{experience.role}</h3>
            <p className="text-lg font-semibold text-gray-200 mt-1">{experience.company}</p>
            <p className="text-md text-gray-400">{experience.location}</p>
          </div>
          <p className="text-md text-gray-400 mt-2 sm:mt-0 bg-gray-700/50 px-3 py-1 rounded-full">{experience.period}</p>
        </div>
        <ul className="mt-6 list-disc list-inside space-y-3 text-gray-300">
          {experience.responsibilities.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </motion.div>
    </AnimatedSection>
  );
};

export default Experience;
