import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FiArrowLeft, FiSave } from 'react-icons/fi';
import LoadingSpinner from '../components/LoadingSpinner';

const EditMusic = () => {
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();
  
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm();

  useEffect(() => {
    fetchMusic();
  }, [id]);

  const fetchMusic = async () => {
    try {
      const response = await axios.get(`/api/music/${id}`);
      const track = response.data;
      
      // Set form values
      setValue('title', track.title);
      setValue('artist', track.artist);
      setValue('album', track.album || '');
      setValue('genre', track.genre);
      setValue('year', track.year || '');
      setValue('duration', track.duration ? formatDuration(track.duration) : '');
      setValue('rating', track.rating || 0);
      setValue('tags', track.tags ? track.tags.join(', ') : '');
      setValue('notes', track.notes || '');
      setValue('isFavorite', track.isFavorite || false);
    } catch (error) {
      console.error('Error fetching music:', error);
      toast.error('Failed to load music track');
      navigate('/music');
    } finally {
      setInitialLoading(false);
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    
    try {
      // Convert tags string to array
      const tagsArray = data.tags 
        ? data.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
        : [];

      // Convert duration to seconds if provided
      const durationInSeconds = data.duration 
        ? parseDurationToSeconds(data.duration)
        : 0;

      const musicData = {
        ...data,
        tags: tagsArray,
        duration: durationInSeconds,
        year: data.year ? parseInt(data.year) : undefined,
        rating: data.rating ? parseInt(data.rating) : 0
      };

      await axios.put(`/api/music/${id}`, musicData);
      toast.success('Music track updated successfully!');
      navigate('/music');
    } catch (error) {
      console.error('Error updating music:', error);
      toast.error(error.response?.data?.message || 'Failed to update music track');
    } finally {
      setLoading(false);
    }
  };

  const parseDurationToSeconds = (duration) => {
    // Handle formats like "3:45" or "3m 45s" or "225" (seconds)
    if (duration.includes(':')) {
      const [minutes, seconds] = duration.split(':').map(Number);
      return minutes * 60 + seconds;
    } else if (duration.includes('m') || duration.includes('s')) {
      // Handle formats like "3m 45s"
      const minutesMatch = duration.match(/(\d+)m/);
      const secondsMatch = duration.match(/(\d+)s/);
      const minutes = minutesMatch ? parseInt(minutesMatch[1]) : 0;
      const seconds = secondsMatch ? parseInt(secondsMatch[1]) : 0;
      return minutes * 60 + seconds;
    } else {
      // Assume it's already in seconds
      return parseInt(duration) || 0;
    }
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

  if (initialLoading) {
    return <LoadingSpinner size="large" className="py-16" />;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigate('/music')}
          className="mr-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <FiArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Music Track</h1>
          <p className="text-gray-600">Update track information</p>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Basic Information */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input
                  type="text"
                  {...register('title', { required: 'Title is required' })}
                  className={`form-input ${errors.title ? 'border-red-500' : ''}`}
                  placeholder="Enter track title"
                />
                {errors.title && (
                  <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Artist *</label>
                <input
                  type="text"
                  {...register('artist', { required: 'Artist is required' })}
                  className={`form-input ${errors.artist ? 'border-red-500' : ''}`}
                  placeholder="Enter artist name"
                />
                {errors.artist && (
                  <p className="text-red-500 text-sm mt-1">{errors.artist.message}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="form-group">
                <label className="form-label">Album</label>
                <input
                  type="text"
                  {...register('album')}
                  className="form-input"
                  placeholder="Enter album name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Genre *</label>
                <input
                  type="text"
                  {...register('genre', { required: 'Genre is required' })}
                  className={`form-input ${errors.genre ? 'border-red-500' : ''}`}
                  placeholder="Enter genre"
                />
                {errors.genre && (
                  <p className="text-red-500 text-sm mt-1">{errors.genre.message}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="form-group">
                <label className="form-label">Year</label>
                <select
                  {...register('year')}
                  className="form-input form-select"
                >
                  <option value="">Select year</option>
                  {years.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Duration</label>
                <input
                  type="text"
                  {...register('duration')}
                  className="form-input"
                  placeholder="e.g., 3:45 or 225 (seconds)"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Format: MM:SS or seconds (e.g., 3:45 or 225)
                </p>
              </div>
            </div>

            {/* Rating and Tags */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="form-group">
                <label className="form-label">Rating</label>
                <select
                  {...register('rating')}
                  className="form-input form-select"
                >
                  <option value={0}>No rating</option>
                  <option value={1}>1 ⭐</option>
                  <option value={2}>2 ⭐⭐</option>
                  <option value={3}>3 ⭐⭐⭐</option>
                  <option value={4}>4 ⭐⭐⭐⭐</option>
                  <option value={5}>5 ⭐⭐⭐⭐⭐</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Tags</label>
                <input
                  type="text"
                  {...register('tags')}
                  className="form-input"
                  placeholder="Enter tags separated by commas"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Separate multiple tags with commas (e.g., rock, 90s, favorite)
                </p>
              </div>
            </div>

            {/* Notes */}
            <div className="form-group">
              <label className="form-label">Notes</label>
              <textarea
                {...register('notes')}
                className="form-input form-textarea"
                placeholder="Add any notes about this track..."
                rows={4}
              />
            </div>

            {/* Favorite */}
            <div className="form-group">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...register('isFavorite')}
                  className="mr-2"
                />
                <span className="form-label mb-0">Add to favorites</span>
              </label>
            </div>

            {/* Submit Buttons */}
            <div className="flex justify-end space-x-4 pt-6 border-t">
              <button
                type="button"
                onClick={() => navigate('/music')}
                className="btn btn-secondary"
              >
                Cancel
              </button>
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
                    Update Music
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditMusic;
