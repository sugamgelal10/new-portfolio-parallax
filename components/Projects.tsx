
import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import SectionHeader from './SectionHeader';
import { GithubIcon, ExternalLinkIcon, XIcon } from './Icons';
import { ProjectData } from '../data';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

// FIX: Define the ProjectsProps interface.
interface ProjectsProps {
  projects: ProjectData[];
}

const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedProject = projects.find((p) => p.id === selectedId);

  return (
    <AnimatedSection>
      <SectionHeader title="My Projects" />
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            layoutId={project.id}
            onClick={() => setSelectedId(project.id)}
            variants={cardVariants}
            className="bg-[#1a1a1a] rounded-lg shadow-lg overflow-hidden border border-gray-700/50 p-8 cursor-pointer transition-all duration-300 hover:shadow-cyan-500/20 hover:border-cyan-500/50 hover:scale-105"
          >
            <h3 className="text-2xl font-bold text-cyan-300">{project.title}</h3>
            <p className="text-lg font-semibold text-gray-200 mt-1">{project.role}</p>
            <p className="text-md text-gray-400 mt-4">
              {project.description[0].substring(0, 100)}...
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.slice(0, 3).map(tech => (
                 <span key={tech} className="bg-gray-700/50 text-gray-300 px-3 py-1 rounded-full text-xs font-medium">
                    {tech}
                 </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {selectedId && selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              layoutId={selectedId}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-[#1a1a1a] rounded-lg shadow-2xl overflow-hidden border border-gray-700/50 w-full max-w-3xl max-h-[90vh] flex flex-col"
            >
              <div className="p-8 overflow-y-auto">
                <h3 className="text-3xl font-bold text-cyan-300">{selectedProject.title}</h3>
                <p className="text-lg font-semibold text-gray-200 mt-1">{selectedProject.role}</p>
                
                <ul className="mt-6 list-disc list-inside space-y-3 text-gray-300">
                  {selectedProject.description.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <h4 className="text-xl font-bold text-cyan-300 mt-8 mb-4">Technologies Used</h4>
                <div className="flex flex-wrap gap-3">
                    {selectedProject.technologies.map(tech => (
                        <span key={tech} className="bg-gray-700/50 text-gray-200 px-4 py-2 rounded-full text-sm font-medium border border-cyan-500/20">
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="mt-8 flex items-center space-x-4">
                    {selectedProject.links.github && (
                        <a href={selectedProject.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                            <GithubIcon /> <span>GitHub</span>
                        </a>
                    )}
                    {selectedProject.links.live && (
                         <a href={selectedProject.links.live} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                            <ExternalLinkIcon /> <span>Live Demo</span>
                        </a>
                    )}
                </div>
              </div>
               <motion.button
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
                onClick={() => setSelectedId(null)}
                aria-label="Close project details"
              >
                <XIcon />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedSection>
  );
};

export default Projects;
