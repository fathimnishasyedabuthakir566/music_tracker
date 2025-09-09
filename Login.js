import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import { FiMail, FiLock } from 'react-icons/fi';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        toast.success('Login successful!');
        navigate('/dashboard');
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        
        {/* Floating Music Notes Animation */}
        <div className="absolute top-10 left-10 w-8 h-8 text-yellow-300 opacity-60 animate-bounce">
          🎵
        </div>
        <div className="absolute top-20 right-20 w-6 h-6 text-pink-300 opacity-50 animate-pulse">
          🎶
        </div>
        <div className="absolute bottom-20 left-20 w-10 h-10 text-blue-300 opacity-40 animate-bounce">
          🎼
        </div>
        <div className="absolute bottom-10 right-10 w-7 h-7 text-green-300 opacity-60 animate-pulse">
          🎤
        </div>
        <div className="absolute top-1/2 left-10 w-5 h-5 text-purple-300 opacity-50 animate-bounce">
          🎸
        </div>
        <div className="absolute top-1/3 right-10 w-6 h-6 text-red-300 opacity-40 animate-pulse">
          🥁
        </div>
        
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-yellow-500 to-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      </div>

      {/* Login Form */}
      <div className="relative z-10 w-full max-w-md mx-auto px-4">
        <div className="card bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
          <div className="card-header text-center bg-gradient-to-r from-purple-600/20 to-blue-600/20">
            <div className="mb-4">
              <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                🎵
              </div>
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Welcome Back
            </h1>
            <p className="text-gray-300 mt-2 text-lg">Sign in to your music world</p>
          </div>
          
          <div className="card-body bg-white/5">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="form-group">
                <label className="form-label text-white font-semibold">Email</label>
                <div className="relative">
                  <FiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 text-lg" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input pl-12 bg-white/10 border-white/30 text-white placeholder-gray-300 focus:border-purple-400 focus:bg-white/20"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label text-white font-semibold">Password</label>
                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 text-lg" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-input pl-12 bg-white/10 border-white/30 text-white placeholder-gray-300 focus:border-purple-400 focus:bg-white/20"
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105"
              >
                {loading ? (
                  <>
                    <div className="spinner w-5 h-5 border-white"></div>
                    Signing In...
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <span className="text-lg">🎵</span>
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="card-footer text-center bg-gradient-to-r from-purple-600/10 to-blue-600/10">
            <p className="text-gray-300">
              Don't have an account?{' '}
              <Link 
                to="/register" 
                className="text-purple-300 hover:text-purple-200 font-semibold transition-colors duration-300 hover:underline"
              >
                Sign up here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
