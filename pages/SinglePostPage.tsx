import React from 'react';
import { motion } from 'framer-motion';
import { BlogPost } from '../data';
import SectionHeader from '../components/SectionHeader';

interface SinglePostPageProps {
    post: BlogPost;
}

const SinglePostPage: React.FC<SinglePostPageProps> = ({ post }) => {
    return (
        <div className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-3xl mx-auto px-6 lg:px-8"
            >
                <SectionHeader title={post.title} />
                <div className="text-center text-gray-400 mb-8">
                    <span>By {post.author}</span> &bull; <span>{post.date}</span>
                </div>
                <img src={post.imageUrl} alt={post.title} className="w-full h-auto rounded-lg shadow-lg mb-12" />
                
                <div className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed space-y-6">
                    {post.content.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>

                <div className="text-center mt-16">
                    <a href="#/blog" className="text-cyan-400 hover:text-cyan-300 font-semibold text-lg transition-colors">
                        &larr; Back to all posts
                    </a>
                </div>
            </motion.div>
        </div>
    );
};

export default SinglePostPage;
