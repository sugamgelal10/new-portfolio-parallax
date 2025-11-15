import React from 'react';
import { motion } from 'framer-motion';
import { BlogPost } from '../data';
import SectionHeader from '../components/SectionHeader';

interface BlogPageProps {
    posts: BlogPost[];
}

const BlogPage: React.FC<BlogPageProps> = ({ posts }) => {
    return (
        <div className="pt-28 pb-20 bg-[#111111]">
            <div className="max-w-4xl mx-auto px-6 lg:px-8">
                <SectionHeader title="The Blog" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {posts.map((post, index) => (
                        <motion.a
                            key={post.id}
                            href={`#/blog/${post.slug}`}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            className="bg-[#1a1a1a] rounded-lg shadow-lg overflow-hidden border border-gray-700/50 flex flex-col group"
                        >
                            <div className="overflow-hidden">
                                <img 
                                    src={post.imageUrl} 
                                    alt={post.title} 
                                    className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-300" 
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-2xl font-bold text-cyan-300 mb-2 group-hover:text-cyan-200 transition-colors">{post.title}</h3>
                                <p className="text-gray-400 text-sm mb-4">{post.author} &bull; {post.date}</p>
                                <p className="text-gray-300 flex-grow">{post.excerpt}</p>
                                <span className="mt-4 text-cyan-400 font-semibold self-start">
                                    Read Article &rarr;
                                </span>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BlogPage;
