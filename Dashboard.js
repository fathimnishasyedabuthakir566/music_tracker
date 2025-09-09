import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FiMusic, FiPlay, FiHeart, FiTrendingUp, FiClock } from 'react-icons/fi';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentTracks, setRecentTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsResponse, musicResponse] = await Promise.all([
        axios.get('/api/music/stats/overview'),
        axios.get('/api/music?limit=5&sortBy=lastPlayed&sortOrder=desc')
      ]);

      setStats(statsResponse.data);
      setRecentTracks(musicResponse.data.music);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatPlayTime = (totalSeconds) => {
    if (!totalSeconds) return '0h 0m';
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  if (loading) {
    return <LoadingSpinner size="large" className="py-16" />;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's your music overview.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <FiMusic className="text-2xl text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Tracks</p>
                <p className="text-2xl font-bold text-gray-900">{stats?.totalTracks || 0}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg">
                <FiPlay className="text-2xl text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Play Time</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatPlayTime(stats?.totalPlayTime || 0)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="bg-red-100 p-3 rounded-lg">
                <FiHeart className="text-2xl text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Favorite Genres</p>
                <p className="text-2xl font-bold text-gray-900">{stats?.genreStats?.length || 0}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-lg">
                <FiTrendingUp className="text-2xl text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Recent Activity</p>
                <p className="text-2xl font-bold text-gray-900">{recentTracks.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Top Genres */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-xl font-semibold">Top Genres</h2>
          </div>
          <div className="card-body">
            {stats?.genreStats && stats.genreStats.length > 0 ? (
              <div className="space-y-4">
                {stats.genreStats.map((genre, index) => (
                  <div key={genre._id} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium text-blue-600">
                        {index + 1}
                      </div>
                      <span className="ml-3 font-medium">{genre._id}</span>
                    </div>
                    <span className="text-gray-600">{genre.count} tracks</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No genre data available</p>
            )}
          </div>
        </div>

        {/* Recent Tracks */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Recently Played</h2>
              <Link to="/music" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View All
              </Link>
            </div>
          </div>
          <div className="card-body">
            {recentTracks.length > 0 ? (
              <div className="space-y-4">
                {recentTracks.map((track) => (
                  <div key={track._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                        <FiMusic className="text-gray-500" />
                      </div>
                      <div className="ml-3">
                        <p className="font-medium text-gray-900">{track.title}</p>
                        <p className="text-sm text-gray-600">{track.artist}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <FiClock className="mr-1" />
                      {track.lastPlayed ? new Date(track.lastPlayed).toLocaleDateString() : 'Never'}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FiMusic className="text-4xl text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">No recent tracks</p>
                <Link to="/music/add" className="btn btn-primary">
                  Add Your First Track
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <div className="card">
          <div className="card-header">
            <h2 className="text-xl font-semibold">Quick Actions</h2>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link to="/music/add" className="btn btn-primary w-full justify-center">
                Add New Music
              </Link>
              <Link to="/music" className="btn btn-secondary w-full justify-center">
                Browse Collection
              </Link>
              <Link to="/profile" className="btn btn-secondary w-full justify-center">
                Update Profile
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
