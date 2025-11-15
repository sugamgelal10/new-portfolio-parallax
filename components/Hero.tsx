import React, { useRef, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from './Icons';
import HeroScene from './HeroScene';

const Hero: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '200%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);

  const socialLinks = [
    { href: 'mailto:sugamgelal@gmail.com', icon: <MailIcon />, label: 'Email' },
    { href: 'tel:+9779815397684', icon: <PhoneIcon />, label: 'Phone' },
    { href: 'https://www.linkedin.com/in/sugam-gelal', icon: <LinkedinIcon />, label: 'LinkedIn' },
    { href: 'https://github.com/sugamgelal10', icon: <GithubIcon />, label: 'GitHub' },
  ];

  return (
    <motion.div
      ref={targetRef}
      style={{ opacity }}
      className="relative h-screen w-full overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="bg-black w-full h-full" />}>
           <HeroScene />
        </Suspense>
      </div>
      
      <motion.div
        style={{ y: textY }}
        className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="font-syncopate text-5xl md:text-8xl lg:text-9xl font-bold uppercase tracking-widest"
        >
          Sugam Gelal
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
          className="mt-4 text-lg md:text-2xl max-w-2xl text-cyan-300 tracking-wider"
        >
          MERN Stack Developer
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: 'easeOut' }}
          className="mt-8 flex items-center space-x-6"
        >
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-cyan-400 transition-colors duration-300"
              aria-label={link.label}
            >
              {link.icon}
            </a>
          ))}
        </motion.div>
      </motion.div>
      
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </motion.div>
  );
};

export default Hero;