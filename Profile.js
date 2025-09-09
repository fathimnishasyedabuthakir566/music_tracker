import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FiUser, FiMail, FiSave, FiMusic, FiHeart, FiTrendingUp } from 'react-icons/fi';
import LoadingSpinner from '../components/LoadingSpinner';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(true);
  const [userStats, setUserStats] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    favoriteGenres: []
  });

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || '',
        email: user.email || '',
        favoriteGenres: user.favoriteGenres || []
      });
    }
    fetchUserStats();
  }, [user]);

  const fetchUserStats = async () => {
    try {
      const response = await axios.get('/api/users/stats');
      setUserStats(response.data);
    } catch (error) {
      console.error('Error fetching user stats:', error);
    } finally {
      setStatsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGenreChange = (e) => {
    const value = e.target.value;
    const genres = value.split(',').map(genre => genre.trim()).filter(genre => genre);
    setFormData(prev => ({
      ...prev,
      favoriteGenres: genres
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.put('/api/users/profile', formData);
      updateUser(response.data);
      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const formatPlayTime = (totalSeconds) => {
    if (!totalSeconds) return '0h 0m';
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile</h1>
        <p className="text-gray-600">Manage your account settings and view your statistics</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile Form */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="card-header">
              <h2 className="text-xl font-semibold">Account Information</h2>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="form-group">
                  <label className="form-label">Username</label>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      className="form-input pl-10"
                      placeholder="Enter username"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email</label>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input pl-10"
                      placeholder="Enter email"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Favorite Genres</label>
                  <input
                    type="text"
                    value={formData.favoriteGenres.join(', ')}
                    onChange={handleGenreChange}
                    className="form-input"
                    placeholder="Enter favorite genres separated by commas"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Separate multiple genres with commas (e.g., Rock, Pop, Jazz)
                  </p>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary"
                  >
                    {loading ? (
                      <>
                        <div className="spinner w-4 h-4"></div>
                        Updating...
                      </>
                    ) : (
                      <>
                        <FiSave />
                        Update Profile
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="space-y-6">
          <div className="card">
            <div className="card-header">
              <h2 className="text-xl font-semibold">Your Statistics</h2>
            </div>
            <div className="card-body">
              {statsLoading ? (
                <LoadingSpinner />
              ) : userStats ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <FiMusic className="text-blue-600 mr-2" />
                      <span className="text-sm text-gray-600">Total Tracks</span>
                    </div>
                    <span className="font-semibold">{userStats.totalTracks}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <FiHeart className="text-red-600 mr-2" />
                      <span className="text-sm text-gray-600">Favorites</span>
                    </div>
                    <span className="font-semibold">{userStats.favoriteTracks}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <FiTrendingUp className="text-green-600 mr-2" />
                      <span className="text-sm text-gray-600">Unique Genres</span>
                    </div>
                    <span className="font-semibold">{userStats.uniqueGenres}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <FiMusic className="text-purple-600 mr-2" />
                      <span className="text-sm text-gray-600">Unique Artists</span>
                    </div>
                    <span className="font-semibold">{userStats.uniqueArtists}</span>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Total Play Time</span>
                      <span className="font-semibold">
                        {formatPlayTime(userStats.totalPlayTime)}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-center">No statistics available</p>
              )}
            </div>
          </div>

          {/* Account Info */}
          <div className="card">
            <div className="card-header">
              <h2 className="text-xl font-semibold">Account Details</h2>
            </div>
            <div className="card-body">
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-600">Member since</span>
                  <p className="font-medium">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">User ID</span>
                  <p className="font-mono text-xs text-gray-500">{user?._id}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
