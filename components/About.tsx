import React from "react";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

interface AboutProps {
  summary: string;
}

const About: React.FC<AboutProps> = ({ summary }) => {
  return (
    <AnimatedSection>
      <SectionHeader title="Profile" />
      <div className="text-center text-lg md:text-xl leading-relaxed text-gray-300">
        {summary}
      </div>
    </AnimatedSection>
  );
};

export default About;
