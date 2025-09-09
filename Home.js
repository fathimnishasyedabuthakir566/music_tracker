import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FiMusic, FiTrendingUp, FiHeart, FiSearch } from 'react-icons/fi';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center py-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Track Your Music Journey
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Organize your music collection, track your listening habits, and discover new favorites 
          with our comprehensive music tracking platform.
        </p>
        
        {user ? (
          <div className="flex justify-center space-x-4">
            <Link to="/dashboard" className="btn btn-primary text-lg px-8 py-3">
              Go to Dashboard
            </Link>
            <Link to="/music/add" className="btn btn-secondary text-lg px-8 py-3">
              Add Music
            </Link>
          </div>
        ) : (
          <div className="flex justify-center space-x-4">
            <Link to="/register" className="btn btn-primary text-lg px-8 py-3">
              Get Started
            </Link>
            <Link to="/login" className="btn btn-secondary text-lg px-8 py-3">
              Login
            </Link>
          </div>
        )}
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
        <div className="text-center">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiMusic className="text-2xl text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Music Collection</h3>
          <p className="text-gray-600">
            Organize and manage your entire music library with detailed information.
          </p>
        </div>

        <div className="text-center">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiTrendingUp className="text-2xl text-green-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Play Statistics</h3>
          <p className="text-gray-600">
            Track your listening habits and discover your most played tracks.
          </p>
        </div>

        <div className="text-center">
          <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiHeart className="text-2xl text-red-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Favorites</h3>
          <p className="text-gray-600">
            Mark your favorite tracks and create personalized playlists.
          </p>
        </div>

        <div className="text-center">
          <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiSearch className="text-2xl text-purple-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Smart Search</h3>
          <p className="text-gray-600">
            Find your music quickly with powerful search and filtering options.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Why Choose Music Tracker?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
            <div className="text-gray-600">Free to Use</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">∞</div>
            <div className="text-gray-600">Unlimited Tracks</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
            <div className="text-gray-600">Always Available</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
