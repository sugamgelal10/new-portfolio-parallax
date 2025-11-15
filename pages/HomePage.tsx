import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Education from '../components/Education';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import BlogPreview from '../components/BlogPreview';
import { PortfolioData } from '../data';

interface HomePageProps {
    data: PortfolioData;
}

const HomePage: React.FC<HomePageProps> = ({ data }) => {
  return (
    <>
      <Hero />
      <main className="relative z-10 bg-[#0a0a0a]">
        <About summary={data.profileSummary} />
        <Experience experience={data.experience} />
        <Projects projects={data.projects} />
        <Education education={data.education} />
        <Skills skills={data.skills} />
        <Contact />
        <BlogPreview posts={data.blog.posts} />
      </main>
    </>
  );
};

export default HomePage;
