import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import BlogPage from './pages/BlogPage';
import SinglePostPage from './pages/SinglePostPage';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { portfolioData } from './data';

const App: React.FC = () => {
  const [location, setLocation] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setLocation(window.location.hash || '#/');
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  let pageContent;
  let pageKey = location;

  if (location.startsWith('#/blog/')) {
    const slug = location.substring(7); // '#/blog/'.length
    const post = portfolioData.blog.posts.find(p => p.slug === slug);
    pageContent = post ? <SinglePostPage post={post} /> : <HomePage data={portfolioData} />;
    pageKey = post ? post.slug : 'not-found';
  } else if (location === '#/blog') {
    pageContent = <BlogPage posts={portfolioData.blog.posts} />;
    pageKey = 'blog';
  } else {
    pageContent = <HomePage data={portfolioData} />;
    pageKey = 'home';
  }

  return (
    <div className="bg-[#0a0a0a] text-gray-200">
      <Cursor />
      <Navbar location={location} />
      <AnimatePresence mode="wait">
        <motion.div
          key={pageKey}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {pageContent}
        </motion.div>
      </AnimatePresence>
      <Footer />
    </div>
  );
};

export default App;