import React from 'react';
import { portfolioData } from '../data';

const Footer: React.FC = () => {
  const { socialLinks } = portfolioData.contact;

  return (
    <footer className="bg-[#0a0a0a] relative z-20">
      <div className="max-w-4xl mx-auto py-12 px-6 lg:px-8 text-center border-t border-gray-800">
        <div className="flex justify-center items-center space-x-4 mb-8">
            <a href="#/" className="text-gray-400 hover:text-cyan-400 transition-colors">Home</a>
            <span className="text-gray-600">|</span>
            <a href="#/blog" className="text-gray-400 hover:text-cyan-400 transition-colors">Blog</a>
        </div>
        <div className="flex justify-center items-center space-x-6">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 transform hover:scale-110"
                aria-label={link.label}
              >
                <Icon />
              </a>
            );
          })}
        </div>
        <div className="mt-8 pt-8">
            <p className="text-gray-500">&copy; {new Date().getFullYear()} Sugam Gelal. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;