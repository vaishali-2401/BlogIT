import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Instagram, Twitter, Mail, X, ArrowRight } from 'lucide-react';
import CreatePost from './CreatePost';
import { Routes, Route, useNavigate, useLocation} from 'react-router-dom';
import CategoryPage from './CategoryPage';
import BlogDetails from './BlogDetails';



const categories = [
  { name: 'Science', img: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800' },
  { name: 'Cooking', img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800' },
  { name: 'Traveling', img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800' },
  { name: 'Farming', img: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800' },
  { name: 'Music', img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800' },
  { name: 'Sports', img: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800' },
  { name: 'Hobbies', img: 'https://media.istockphoto.com/id/1272335976/photo/a-image-with-top-view-showing-the-hands-of-a-indian-craftsman.webp?a=1&b=1&s=612x612&w=0&k=20&c=0HkluBXlWx8d4hjQuvv9IWwlxMzQs14KM8BtdaQkd0o=' },
  { name: 'Art', img: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=800' },
];

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('profile')));
  const [isCreating, setIsCreating] = useState(false); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const navigate = useNavigate();

  const [allPosts, setAllPosts] = useState([]); 
  const [filteredPosts, setFilteredPosts] = useState([]); 

  const location = useLocation();

useEffect(() => {
  if (location.state?.editPost) {
    setIsCreating(true); // Open the editor automatically
  }
}, [location]);

  useEffect(() => {
    const getPosts = async () => {
      try {
        const { data } = await axios.get('https://blogit-backend-8ty7.onrender.com/posts');
        setAllPosts(data);
        setFilteredPosts(data); 
      } catch (error) {
        console.log("Error fetching posts:", error);
      }
    };
    getPosts();
  }, []);

  const logout = () => {
    localStorage.clear();
    setUser(null);
    navigate('/');
    window.location.reload();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isLogin ? 'signin' : 'signup';
      const { data } = await axios.post(`https://blogit-backend-8ty7.onrender.com/user/${endpoint}`, formData);
      localStorage.setItem('profile', JSON.stringify(data));
      alert(isLogin ? "Logged in successfully! ✅" : "Account Created! Welcome! 🚀");
      setIsModalOpen(false);
      window.location.reload(); 
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#1a1a1a]">
      {/* Navigation - Always Visible */}
      <nav className="flex justify-between items-center px-12 py-8 max-w-7xl mx-auto">
        <div onClick={() => navigate('/')} className="font-bold text-2xl tracking-tighter cursor-pointer">blogIT</div>
        <div className="flex items-center gap-6">
          {user ? (
            <div className="flex items-center gap-4">
              <button onClick={() => setIsCreating(!isCreating)} className="text-sm font-medium border border-black/20 px-6 py-2 rounded-full hover:bg-black hover:text-white transition-all">
                {isCreating ? 'Close Editor' : 'Write a Blog'}
              </button>
              <span className="font-medium text-gray-600">Hi, {user.result.name.split(' ')[0]}</span>
              <button onClick={logout} className="bg-red-50 text-red-600 px-6 py-2 rounded-full text-sm font-medium hover:bg-red-100 transition-all">
                Logout
              </button>
            </div>
          ) : (
            <button onClick={() => setIsModalOpen(true)} className="bg-black text-white px-8 py-2.5 rounded-full text-sm font-medium hover:scale-105 transition-all shadow-lg">
              Get Started
            </button>
          )}
        </div>
      </nav>

      {/* --- SWITCHBOARD START --- */}
      <Routes>
        {/* ROUTE 1: Home Page */}
        <Route path="/" element={
          <>
            <header className="text-center py-20">
              <h1 className="text-[120px] font-serif italic leading-none mb-6">BlogIT</h1>
              <p className="text-gray-500 italic text-xl max-w-xl mx-auto">
                a perfect place for reading, writing blogs on your favourite topics
              </p>
            </header>

            {isCreating && user && (
              <div className="animate-in fade-in slide-in-from-top-4 duration-500 mb-20">
                <CreatePost user={user} />
              </div>
            )}

            <main className="max-w-7xl mx-auto px-12 pb-32">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-16">
                {categories.map((cat) => (
                  <div key={cat.name} onClick={() => navigate(`/category/${cat.name}`)} className="flex flex-col items-center group cursor-pointer">
                    <div className="w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-5 shadow-sm group-hover:shadow-xl transition-all duration-500">
                      <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                      <span className="font-semibold text-lg text-gray-800">{cat.name}</span>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    </div>
                  </div>
                ))}
              </div>
            </main>

            <section className="max-w-7xl mx-auto px-12 py-20 border-t border-gray-100">
              <h2 className="text-4xl font-serif italic mb-10">Latest Stories</h2>
              {filteredPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {filteredPosts.map((post) => (
                    <div key={post._id} className="bg-white p-6 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all">
                      <img src={post.imageLink} className="w-full h-52 object-cover rounded-[2rem] mb-4" alt={post.title} />
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-orange-500">{post.category}</span>
                        <span className="text-gray-400 text-xs">By {post.name}</span>
                      </div>
                      <h3 className="text-2xl font-serif leading-tight mb-4">{post.title}</h3>
                      <div className="text-gray-500 text-sm line-clamp-3 mb-6" dangerouslySetInnerHTML={{ __html: post.content }} />
                      <button onClick={() => navigate(`/blog/${post._id}`)} className="text-sm font-bold border-b-2 border-black pb-1 hover:text-gray-600 transition-all">
                        Read More
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-400 italic">No blogs yet.</p>
              )}
            </section>
          </>
        } />

        {/* ROUTE 2: Category Pages */}
        <Route path="/category/:categoryName" element={<CategoryPage />} />

        {/* ROUTE 3: Single Blog Details */}
        <Route path="/blog/:id" element={<BlogDetails />} />
      </Routes>
      {/* --- SWITCHBOARD END --- */}

      {/* Footer - Always Visible */}
      <footer className="max-w-7xl mx-auto px-12 py-20 border-t border-gray-200/60 mt-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <h2 className="font-bold text-2xl tracking-tighter mb-3">blogIT</h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">123 Tech Lane, Indore, MP 453331</p>
          </div>
          <div className="flex-1 text-center">
            <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] mb-3">Designed & Created by</p>
            <p className="text-black font-serif italic text-3xl">Vaishali Gupta</p>
            <p className="text-gray-400 text-xs mt-6">&copy; 2026 blogIT. All rights reserved.</p>
          </div>
          <div className="flex-1 flex justify-center md:justify-end gap-6">
            <Instagram className="w-5 h-5 text-pink-600 cursor-pointer" />
            <Twitter className="w-5 h-5 text-blue-400 cursor-pointer" />
            <Mail className="w-5 h-5 text-gray-600 cursor-pointer" />
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-[3.5rem] p-12 shadow-2xl animate-in fade-in zoom-in duration-300">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 p-2 hover:bg-gray-100 rounded-full">
              <X className="w-6 h-6 text-gray-400" />
            </button>
            <h2 className="text-3xl font-bold text-center mb-10">{isLogin ? 'Welcome Back' : 'Join BlogIT'}</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="flex gap-4">
                  <input required placeholder="First Name" className="w-1/2 px-6 py-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-black transition-all" onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
                  <input required placeholder="Last Name" className="w-1/2 px-6 py-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-black transition-all" onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
                </div>
              )}
              <input required type="email" placeholder="Email Address" className="w-full px-6 py-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-black transition-all" onChange={(e) => setFormData({...formData, email: e.target.value})} />
              <input required type="password" placeholder="Password" className="w-full px-6 py-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-black transition-all" onChange={(e) => setFormData({...formData, password: e.target.value})} />
              <button type="submit" className="w-full py-5 bg-black text-white rounded-[1.5rem] font-bold text-lg mt-6 hover:opacity-90 shadow-xl">
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>
            <p className="mt-8 text-center text-gray-500">
              {isLogin ? "New to BlogIT?" : "Already have an account?"} 
              <span onClick={() => setIsLogin(!isLogin)} className="text-black font-bold cursor-pointer hover:underline"> {isLogin ? 'Register' : 'Login'}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;