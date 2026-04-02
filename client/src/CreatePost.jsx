import React, { useState, useEffect } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

const CreatePost = ({ user }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Check if we were sent here to EDIT an existing post
  const editPost = location.state?.editPost;

  const [postData, setPostData] = useState({
    title: '',
    category: 'Science',
    imageLink: '',
    content: ''
  });

  // If we are in "Edit Mode", fill the fields with the old data
  useEffect(() => {
    if (editPost) {
      setPostData({
        title: editPost.title,
        category: editPost.category,
        imageLink: editPost.imageLink,
        content: editPost.content
      });
    }
  }, [editPost]);

  const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    if (editPost?._id) {
      // --- THIS IS THE EDIT LOGIC ---
      await axios.patch(`https://blogit-backend-8ty7.onrender.com/posts/${editPost._id}`, {
        ...postData,
        name: user?.result?.name
      });
      alert("Changes Saved Successfully! ✨");
    } else {
      // --- THIS IS THE NEW POST LOGIC ---
      await axios.post('https://blogit-backend-8ty7.onrender.com/posts', {
        ...postData,
        name: user?.result?.name,
        creator: user?.result?._id
      });
      alert("New Blog Published! 🚀");
    }
    
    // Clear the edit state and go home
    navigate('/', { state: {} }); 
    window.location.reload(); 
  } catch (error) {
    console.error("Submit Error:", error);
    alert("Failed to save. Check the console for CORS or Network errors.");
  }
};
  return (
    <div className="max-w-4xl mx-auto bg-white p-12 rounded-[3rem] shadow-xl mb-20">
      <h2 className="text-3xl font-serif italic mb-8">
        {editPost ? 'Edit Your Story' : 'Write a New Story'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <input 
          placeholder="Title" 
          value={postData.title}
          className="w-full text-4xl font-serif border-none outline-none placeholder:text-gray-200"
          onChange={(e) => setPostData({ ...postData, title: e.target.value })}
        />
        
        <div className="flex gap-4">
          <select 
            value={postData.category}
            className="bg-gray-50 px-6 py-3 rounded-full text-sm font-bold border-none outline-none"
            onChange={(e) => setPostData({ ...postData, category: e.target.value })}
          >
            <option value="Science">Science</option>
            <option value="Cooking">Cooking</option>
            <option value="Traveling">Traveling</option>
            <option value="Farming">Farming</option>
            <option value="Music">Music</option>
            <option value="Sports">Sports</option>
            <option value="Hobbies">Hobbies</option>
            <option value="Art">Art</option>
          </select>
          
          <input 
            placeholder="Image URL" 
            value={postData.imageLink}
            className="flex-1 bg-gray-50 px-6 py-3 rounded-full text-sm border-none outline-none"
            onChange={(e) => setPostData({ ...postData, imageLink: e.target.value })}
          />
        </div>

        <Editor
          apiKey='s3gpq70xxj6t6d8h5vnpzyh88n0zpr8j7tatoea5b6y0wkoj' // Keep your actual key here
          value={postData.content}
          init={{
            height: 400,
            menubar: false,
            plugins: ['link', 'lists', 'emoticons'],
            toolbar: 'bold italic | bullist numlist | emoticons',
            content_style: 'body { font-family:Georgia,Arial,sans-serif; font-size:16px }'
          }}
          onEditorChange={(newContent) => setPostData({ ...postData, content: newContent })}
        />

        <button type="submit" className="w-full py-4 bg-black text-white rounded-full font-bold text-lg hover:opacity-90">
          {editPost ? 'Save Changes' : 'Publish Blog'}
        </button>
      </form>
    </div>
  );
};

export default CreatePost;