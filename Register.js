import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import { FiUser, FiMail, FiLock } from 'react-icons/fi';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);

    try {
      const result = await register(formData.username, formData.email, formData.password);
      
      if (result.success) {
        toast.success('Registration successful!');
        navigate('/dashboard');
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('An error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        
        {/* Floating Music Instruments Animation */}
        <div className="absolute top-16 left-16 w-10 h-10 text-yellow-300 opacity-70 animate-bounce">
          🎸
        </div>
        <div className="absolute top-24 right-24 w-8 h-8 text-pink-300 opacity-60 animate-pulse">
          🎹
        </div>
        <div className="absolute bottom-24 left-24 w-12 h-12 text-blue-300 opacity-50 animate-bounce">
          🎺
        </div>
        <div className="absolute bottom-16 right-16 w-9 h-9 text-green-300 opacity-70 animate-pulse">
          🎻
        </div>
        <div className="absolute top-1/2 left-16 w-7 h-7 text-purple-300 opacity-60 animate-bounce">
          🎤
        </div>
        <div className="absolute top-1/4 right-16 w-8 h-8 text-red-300 opacity-50 animate-pulse">
          🥁
        </div>
        <div className="absolute bottom-1/3 left-1/2 w-6 h-6 text-cyan-300 opacity-60 animate-bounce">
          🎵
        </div>
        
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      </div>

      {/* Register Form */}
      <div className="relative z-10 w-full max-w-md mx-auto px-4">
        <div className="card bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
          <div className="card-header text-center bg-gradient-to-r from-pink-600/20 to-purple-600/20">
            <div className="mb-4">
              <div className="w-16 h-16 mx-auto bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                🎶
              </div>
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Create Account
            </h1>
            <p className="text-gray-300 mt-2 text-lg">Join the music community</p>
          </div>
          
          <div className="card-body bg-white/5">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="form-group">
                <label className="form-label text-white font-semibold">Username</label>
                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-pink-400 text-lg" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="form-input pl-12 bg-white/10 border-white/30 text-white placeholder-gray-300 focus:border-pink-400 focus:bg-white/20"
                    placeholder="Choose a username"
                    required
                    minLength={3}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label text-white font-semibold">Email</label>
                <div className="relative">
                  <FiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-pink-400 text-lg" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input pl-12 bg-white/10 border-white/30 text-white placeholder-gray-300 focus:border-pink-400 focus:bg-white/20"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label text-white font-semibold">Password</label>
                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-pink-400 text-lg" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-input pl-12 bg-white/10 border-white/30 text-white placeholder-gray-300 focus:border-pink-400 focus:bg-white/20"
                    placeholder="Create a password"
                    required
                    minLength={6}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label text-white font-semibold">Confirm Password</label>
                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-pink-400 text-lg" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="form-input pl-12 bg-white/10 border-white/30 text-white placeholder-gray-300 focus:border-pink-400 focus:bg-white/20"
                    placeholder="Confirm your password"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105"
              >
                {loading ? (
                  <>
                    <div className="spinner w-5 h-5 border-white"></div>
                    Creating Account...
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <span className="text-lg">🎶</span>
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="card-footer text-center bg-gradient-to-r from-pink-600/10 to-purple-600/10">
            <p className="text-gray-300">
              Already have an account?{' '}
              <Link 
                to="/login" 
                className="text-pink-300 hover:text-pink-200 font-semibold transition-colors duration-300 hover:underline"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
