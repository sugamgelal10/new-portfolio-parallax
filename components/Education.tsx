import React from 'react';
import AnimatedSection from './AnimatedSection';
import SectionHeader from './SectionHeader';
import { EducationData } from '../data';

interface EducationProps {
  education: EducationData;
}

const Education: React.FC<EducationProps> = ({ education }) => {
  return (
    <AnimatedSection className="bg-[#111111]">
      <SectionHeader title="Education" />
      <div className="text-center">
        <h3 className="text-2xl font-bold text-cyan-300">{education.degree}</h3>
        <p className="text-lg font-semibold text-gray-200 mt-1">{education.college}</p>
        <p className="text-md text-gray-400">{education.university}</p>
        <p className="text-md text-gray-400 mt-2">Expected Graduation: {education.gradYear}</p>
        <div className="mt-6 max-w-2xl mx-auto">
            <h4 className="font-semibold text-gray-200 text-lg mb-2">Key Areas:</h4>
            <p className="text-gray-300">
                <span className="font-semibold">Concentrations:</span> {education.concentrations.join(', ')} <br/>
                <span className="font-semibold">Related Coursework:</span> {education.coursework.join(', ')}
            </p>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Education;
