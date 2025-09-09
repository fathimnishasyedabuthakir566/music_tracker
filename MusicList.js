import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FiSearch, FiFilter, FiPlay, FiHeart, FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';
import LoadingSpinner from '../components/LoadingSpinner';

const MusicList = () => {
  const [music, setMusic] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    fetchMusic();
    fetchGenres();
  }, [currentPage, searchTerm, selectedGenre, sortBy, sortOrder]);

  const fetchMusic = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: 12,
        sortBy,
        sortOrder
      };

      if (searchTerm) params.search = searchTerm;
      if (selectedGenre) params.genre = selectedGenre;

      const response = await axios.get('/api/music', { params });
      setMusic(response.data.music);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching music:', error);
      toast.error('Failed to fetch music');
    } finally {
      setLoading(false);
    }
  };

  const fetchGenres = async () => {
    try {
      const response = await axios.get('/api/music');
      const uniqueGenres = [...new Set(response.data.music.map(track => track.genre))];
      setGenres(uniqueGenres);
    } catch (error) {
      console.error('Error fetching genres:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this track?')) {
      try {
        await axios.delete(`/api/music/${id}`);
        toast.success('Track deleted successfully');
        fetchMusic();
      } catch (error) {
        console.error('Error deleting track:', error);
        toast.error('Failed to delete track');
      }
    }
  };

  const handlePlay = async (id) => {
    try {
      await axios.put(`/api/music/${id}/play`);
      fetchMusic(); // Refresh to update play count
    } catch (error) {
      console.error('Error updating play count:', error);
    }
  };

  const handleToggleFavorite = async (id, currentStatus) => {
    try {
      await axios.put(`/api/music/${id}`, { isFavorite: !currentStatus });
      toast.success(`Track ${!currentStatus ? 'added to' : 'removed from'} favorites`);
      fetchMusic();
    } catch (error) {
      console.error('Error updating favorite status:', error);
      toast.error('Failed to update favorite status');
    }
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchMusic();
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  if (loading && music.length === 0) {
    return <LoadingSpinner size="large" className="py-16" />;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Music Collection</h1>
          <p className="text-gray-600">Manage and organize your music library</p>
        </div>
        <Link to="/music/add" className="btn btn-primary">
          <FiPlus />
          Add Music
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="card mb-6">
        <div className="card-body">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by title, artist, or album..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-input pl-10"
                />
              </div>
            </div>
            
            <div className="flex gap-4">
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="form-input form-select"
              >
                <option value="">All Genres</option>
                {genres.map(genre => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>

              <select
                value={`${sortBy}-${sortOrder}`}
                onChange={(e) => {
                  const [field, order] = e.target.value.split('-');
                  setSortBy(field);
                  setSortOrder(order);
                }}
                className="form-input form-select"
              >
                <option value="createdAt-desc">Newest First</option>
                <option value="createdAt-asc">Oldest First</option>
                <option value="title-asc">Title A-Z</option>
                <option value="title-desc">Title Z-A</option>
                <option value="artist-asc">Artist A-Z</option>
                <option value="artist-desc">Artist Z-A</option>
                <option value="playCount-desc">Most Played</option>
                <option value="rating-desc">Highest Rated</option>
              </select>

              <button type="submit" className="btn btn-primary">
                <FiFilter />
                Filter
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Music Grid */}
      {music.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {music.map((track) => (
              <div key={track._id} className="card hover:shadow-lg transition-shadow">
                <div className="card-body">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                      {track.title.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handlePlay(track._id)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="Play"
                      >
                        <FiPlay />
                      </button>
                      <button
                        onClick={() => handleToggleFavorite(track._id, track.isFavorite)}
                        className={`p-2 transition-colors ${
                          track.isFavorite 
                            ? 'text-red-500 hover:text-red-600' 
                            : 'text-gray-400 hover:text-red-500'
                        }`}
                        title={track.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                      >
                        <FiHeart fill={track.isFavorite ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-1 truncate" title={track.title}>
                    {track.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2 truncate" title={track.artist}>
                    {track.artist}
                  </p>
                  {track.album && (
                    <p className="text-xs text-gray-500 mb-2 truncate" title={track.album}>
                      {track.album}
                    </p>
                  )}

                  <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                    <span className="bg-gray-100 px-2 py-1 rounded">{track.genre}</span>
                    {track.duration && <span>{formatDuration(track.duration)}</span>}
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <span>{track.playCount} plays</span>
                    {track.rating > 0 && (
                      <span className="flex items-center">
                        ⭐ {track.rating}/5
                      </span>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <Link
                      to={`/music/edit/${track._id}`}
                      className="btn btn-secondary flex-1 text-xs"
                    >
                      <FiEdit />
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(track._id)}
                      className="btn btn-danger text-xs"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="btn btn-secondary"
              >
                Previous
              </button>
              
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index + 1}
                  onClick={() => handlePageChange(index + 1)}
                  className={`btn ${currentPage === index + 1 ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {index + 1}
                </button>
              ))}
              
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="btn btn-secondary"
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16">
          <div className="text-6xl text-gray-300 mb-4">🎵</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No music found</h3>
          <p className="text-gray-600 mb-6">
            {searchTerm || selectedGenre 
              ? 'Try adjusting your search or filters' 
              : 'Start building your music collection'
            }
          </p>
          <Link to="/music/add" className="btn btn-primary">
            <FiPlus />
            Add Your First Track
          </Link>
        </div>
      )}
    </div>
  );
};

export default MusicList;
