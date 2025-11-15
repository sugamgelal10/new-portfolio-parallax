import React from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import SectionHeader from './SectionHeader';
import { BlogPost } from '../data';

interface BlogPreviewProps {
    posts: BlogPost[];
}

const BlogPreview: React.FC<BlogPreviewProps> = ({ posts }) => {
    const latestPosts = posts.slice(0, 3);

    return (
        <AnimatedSection>
            <SectionHeader title="From the Blog" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {latestPosts.map((post, index) => (
                    <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="bg-[#1a1a1a] rounded-lg shadow-lg overflow-hidden border border-gray-700/50 flex flex-col"
                    >
                        <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
                        <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-xl font-bold text-cyan-300 mb-2">{post.title}</h3>
                            <p className="text-gray-400 text-sm mb-4">{post.date}</p>
                            <p className="text-gray-300 flex-grow">{post.excerpt}</p>
                            <a href={`#/blog/${post.slug}`} className="mt-4 text-cyan-400 hover:text-cyan-300 font-semibold self-start">
                                Read More &rarr;
                            </a>
                        </div>
                    </motion.div>
                ))}
            </div>
            <div className="text-center">
                 <a href="#/blog" 
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 inline-block"
                 >
                    View All Posts
                </a>
            </div>
        </AnimatedSection>
    );
};

export default BlogPreview;
