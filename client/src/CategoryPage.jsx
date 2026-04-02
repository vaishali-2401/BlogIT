import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom'; // 1. Added useNavigate here
import axios from 'axios';
import { ArrowLeft } from 'lucide-react';

const CategoryPage = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate(); // 2. Added this line to define navigate
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get('https://blogit-backend-8ty7.onrender.com/posts');
        const filtered = data.filter(post => post.category === categoryName);
        setPosts(filtered);
      } catch (error) {
        console.error("Error fetching category posts:", error);
      }
    };
    fetchPosts();
  }, [categoryName]);

  const handleDelete = async (id) => {
  // We double-check if they are logged in just in case
  const user = JSON.parse(localStorage.getItem('profile'));
  
  if (!user) {
    alert("You are not logged in! Please sign in to delete blogs. 🛑");
    return;
  }

  if (window.confirm("Are you sure you want to delete this blog?")) {
    try {
      await axios.delete(`https://blogit-backend-8ty7.onrender.com/posts/${id}`);
      alert("Blog deleted successfully! 🗑️");
      // Refresh the list without reloading the whole page
      setPosts(posts.filter((post) => post._id !== id));
    } catch (error) {
      console.error("Delete error:", error);
      alert("Something went wrong while deleting.");
    }
  }
};

  return (
    <div className="min-h-screen bg-[#F9F7F2] px-12 py-20">
      <Link to="/" className="flex items-center gap-2 text-gray-500 mb-10 hover:text-black transition-all font-medium">
        <ArrowLeft className="w-5 h-5" /> Back to Home
      </Link>
      
      <h1 className="text-7xl font-serif italic mb-16 tracking-tight">{categoryName} Stories</h1>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post) => (
            <div key={post._id} className="bg-white p-8 rounded-[3rem] shadow-sm hover:shadow-xl transition-all duration-500 group">
              <div className="overflow-hidden rounded-[2.5rem] mb-6">
                <img 
                  src={post.imageLink} 
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700" 
                  alt={post.title} 
                />
              </div>
              
              <h3 className="text-3xl font-serif mb-4 leading-tight">{post.title}</h3>
              
              {/* Short preview of the text */}
              <div 
                className="text-gray-500 line-clamp-2 mb-6 text-sm" 
                dangerouslySetInnerHTML={{ __html: post.content }} 
              />
              
              <div className="pt-6 border-t border-gray-100 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-400 font-serif italic">By {post.name}</span>
                  <button 
                    onClick={() => navigate(`/blog/${post._id}`)}
                    className="text-sm font-bold border-b-2 border-black pb-0.5 hover:text-gray-500 transition-all"
                  >
                    Read More
                  </button>
                </div>

                {/* Edit and Delete Buttons */}
                {/* Only show these buttons if a user is logged in */}
               {localStorage.getItem('profile') ? (
                <div className="flex gap-4 pt-2">
                <button 
                 onClick={() => navigate('/', { state: { editPost: post } })}
                 className="text-xs font-bold uppercase tracking-widest text-blue-500 hover:text-blue-700"
                >
                  Edit
                </button>
              <button 
             onClick={() => handleDelete(post._id)} 
              className="text-xs font-bold uppercase tracking-widest text-red-400 hover:text-red-600"
             >
               Delete
            </button>
             </div>
            ) : (
             <p className="text-[10px] text-gray-400 italic mt-2">Log in to manage this post</p>
            )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-2xl italic text-gray-300 font-serif">No stories in {categoryName} yet. Why not write one?</p>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;