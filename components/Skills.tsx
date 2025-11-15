import React from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import SectionHeader from './SectionHeader';
import { SkillsData } from '../data';

interface SkillsProps {
  skills: SkillsData;
}

const SkillBar: React.FC<{ name: string; level: number }> = ({ name, level }) => {
    return (
        <div className="w-full mb-4">
            <div className="flex justify-between items-center mb-1">
                <span className="text-base font-medium text-gray-300">{name}</span>
                <span className="text-sm font-medium text-cyan-300">{level}%</span>
            </div>
            <div className="w-full bg-gray-700/50 rounded-full h-2.5">
                <motion.div
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2.5 rounded-full"
                    initial={{ width: '0%' }}
                    whileInView={{ width: `${level}%` }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                />
            </div>
        </div>
    );
};

const InterestsList: React.FC<{ items: string[] }> = ({ items }) => (
    <div className="flex flex-wrap gap-3">
        {items.map((item) => (
            <motion.span
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-gray-700/50 text-gray-200 px-4 py-2 rounded-full text-sm font-medium border border-cyan-500/20"
            >
                {item}
            </motion.span>
        ))}
    </div>
);

const Skills: React.FC<SkillsProps> = ({ skills }) => {
  return (
    <AnimatedSection>
      <SectionHeader title="Skills & Interests" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
        <div>
            <h3 className="text-2xl font-bold text-cyan-300 mb-6">Programming</h3>
            {skills.Programming.map(skill => <SkillBar key={skill.name} {...skill} />)}
        </div>
        <div>
            <h3 className="text-2xl font-bold text-cyan-300 mb-6">Technical</h3>
            {skills.Technical.map(skill => <SkillBar key={skill.name} {...skill} />)}
            
            <h3 className="text-2xl font-bold text-cyan-300 mt-12 mb-6">Languages</h3>
            {skills.Languages.map(skill => <SkillBar key={skill.name} {...skill} />)}

            <h3 className="text-2xl font-bold text-cyan-300 mt-12 mb-6">Interests</h3>
            <InterestsList items={skills.Interests} />
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Skills;
