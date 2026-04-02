import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await axios.get(`https://blogit-backend-8ty7.onrender.com/posts`);
        const singlePost = data.find((p) => p._id === id);
        setPost(singlePost);
      } catch (error) {
        console.error("Error fetching blog details:", error);
      }
    };
    fetchPost();
  }, [id]);

  if (!post) return <div className="p-20 text-center font-serif italic text-gray-400 text-2xl">Loading your story...</div>;

  return (
    <div className="min-h-screen bg-[#F9F7F2] px-12 py-20">
      <div className="max-w-3xl mx-auto">
        {/* Top Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="mb-10 flex items-center gap-2 text-gray-400 hover:text-black transition-all font-medium"
        >
          ← Back to Stories
        </button>
        
        {/* Featured Image */}
        <img 
          src={post.imageLink} 
          className="w-full h-[500px] object-cover rounded-[3.5rem] mb-12 shadow-2xl" 
          alt={post.title} 
        />
        
        <div className="space-y-4 mb-12">
          <span className="text-orange-500 font-bold uppercase tracking-[0.2em] text-xs">
            {post.category}
          </span>
          <h1 className="text-7xl font-serif italic leading-[1.1] tracking-tight text-[#1a1a1a]">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 pt-4 border-t border-gray-200/60">
            <p className="text-gray-500 font-medium">By {post.name}</p>
            <span className="text-gray-300">•</span>
            <p className="text-gray-400 text-sm">
              {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>

        {/* THE FULL CONTENT SECTION */}
        <div 
          className="prose prose-lg max-w-none text-gray-800 leading-relaxed font-serif first-letter:text-7xl first-letter:font-bold first-letter:mr-3 first-letter:float-left"
          dangerouslySetInnerHTML={{ __html: post.content }} 
        />

        {/* Bottom Back Button for convenience */}
        <div className="mt-20 pt-10 border-t border-gray-200/60 flex justify-center">
          <button 
            onClick={() => navigate(-1)} 
            className="px-10 py-4 bg-black text-white rounded-full font-bold hover:scale-105 transition-all shadow-lg"
          >
            Finish Reading & Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;