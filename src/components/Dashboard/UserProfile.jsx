import React, { useState, useEffect } from 'react';
import { Users, MapPin, Calendar, ExternalLink, Plus, User, X, Camera, Mail, Globe, Edit3 } from 'lucide-react';
import { useAuth } from '@utils/auth.jsx';
import { useNavigate } from 'react-router-dom';
import { DashboardHeader } from './DashboardHeader';
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Avatar from "../ui/Avatar";

// Helper to build full image URL from backend path (robust)
function buildImageUrl(imagePath) {
  if (!imagePath) return null;

  // If it's already an absolute URL, just return it
  if (typeof imagePath === 'string' && /^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  // Get API base from env and derive backend root (strip trailing / and any /api)
  const rawApiBase = import.meta.env.VITE_API_BASE_URL || '';
  const apiBaseTrimmed = rawApiBase.replace(/\/+$/, ''); // remove trailing slash(es)
  const backendRoot = apiBaseTrimmed.replace(/\/api$/i, '') || window.location.origin;

  // Normalize incoming path: ensure leading slash
  let p = imagePath;
  if (!p.startsWith('/')) p = '/' + p;

  // Normalize upload folder name to lowercase '/uploads' (handles '/Uploads' and '/uploads')
  // If your server serves capitalized '/Uploads', update this to '/Uploads' — but lowercase is standard.
  p = p.replace(/^\/+(uploads|Uploads)/, '/uploads');

  // Return final URL
  return `${backendRoot}${p}`;
}

// Edit Profile Modal Component
function EditProfileModal({ isOpen, onClose, user, onProfileUpdate }) {
  const [formData, setFormData] = useState({
    username: '',
    bio: '',
    location: '',
    website: '',
    profileImage: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  // Initialize form data when modal opens or user data changes
  useEffect(() => {
    if (isOpen && user) {
      setFormData({
        username: user.username || '',
        bio: user.bio || '',
        location: user.location || '',
        website: user.website || '',
        profileImage: user.profileImage || ''
      });

      // If profileImage is a backend path, convert to full URL for preview
      const preview = user.profileImage ? buildImageUrl(user.profileImage) : null;
      setImagePreview(preview);
      setSelectedFile(null);
      setErrors({});
    }
  }, [isOpen, user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({
          ...prev,
          profileImage: 'Please select a valid image file'
        }));
        return;
      }

      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          profileImage: 'Image size must be less than 5MB'
        }));
        return;
      }

      // Store the file and create preview (data URL)
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);

      // Clear any existing error
      if (errors.profileImage) {
        setErrors(prev => ({
          ...prev,
          profileImage: null
        }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (formData.username.trim().length < 2) {
      newErrors.username = 'Username must be at least 2 characters';
    } else if (/\s/.test(formData.username)) {
      newErrors.username = 'Username cannot contain spaces';
    }

    if (formData.bio && formData.bio.length > 160) {
      newErrors.bio = 'Bio must be less than 160 characters';
    }

    if (formData.website) {
      const websiteRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
      if (!websiteRegex.test(formData.website)) {
        newErrors.website = 'Please enter a valid website URL';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        throw new Error('No authentication token found');
      }

      // Use FormData for multipart upload
      const formPayload = new FormData();
      formPayload.append('username', formData.username);
      formPayload.append('bio', formData.bio);
      formPayload.append('location', formData.location);

      // Clean up website URL
      let cleanWebsite = formData.website;
      if (cleanWebsite && !cleanWebsite.startsWith('http')) {
        cleanWebsite = cleanWebsite.replace(/^(https?:\/\/)?/, '');
      }
      formPayload.append('website', cleanWebsite);

      // Append image file if selected
      if (selectedFile) {
        formPayload.append('profileImage', selectedFile);
      }

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/auth/profile`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        }, // No Content-Type header for FormData
        body: formPayload,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to update profile');
      }

      const result = await response.json();
      console.log('Profile update response:', result);

      // Call the callback to update the parent component
      if (onProfileUpdate) {
        onProfileUpdate(result.user || result);
      }

      // Close the modal
      onClose();

      // Show success message
      console.log('Profile updated successfully');

    } catch (err) {
      console.error('Error updating profile:', err.message);
      setErrors({
        submit: err.message || 'Failed to update profile. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="bg-white max-w-md w-full mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Edit Profile</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Profile Image */}
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <Avatar className="h-24 w-24">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Profile preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white text-2xl font-medium">
                    {formData.username?.charAt(0)?.toUpperCase() || user?.username?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                )}
              </Avatar>
              <label
                htmlFor="profile-image"
                className="absolute -bottom-2 -right-2 bg-purple-600 text-white rounded-full p-2 cursor-pointer hover:bg-purple-700 transition-colors"
              >
                <Camera className="w-4 h-4" />
              </label>
              <input
                id="profile-image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>
            {errors.profileImage && (
              <p className="text-red-500 text-xs">{errors.profileImage}</p>
            )}
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            <Input
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="Your username"
              required
              error={errors.username}
            />

            <Textarea
              label="Bio"
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              placeholder="Tell us about yourself..."
              rows={3}
              error={errors.bio}
              helperText={`${formData.bio.length}/160 characters`}
            />

            <Input
              label="Location"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="Where are you based?"
              error={errors.location}
            />

            <Input
              label="Website"
              name="website"
              value={formData.website}
              onChange={handleInputChange}
              placeholder="your-website.com"
              error={errors.website}
            />
          </div>

          {/* Submit Error */}
          {errors.submit && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-800 text-sm">{errors.submit}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

// Main User Profile Component
export default function UserProfile() {
  const [activeTab, setActiveTab] = useState('Home');
  const [userPosts, setUserPosts] = useState([]);
  const [followingList, setFollowingList] = useState([]);
  const [postsLoading, setPostsLoading] = useState(true);
  const [followingLoading, setFollowingLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { user, loading, error, refreshUser } = useAuth();
  const navigate = useNavigate();

  // Fetch user posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const userId = localStorage.getItem('userId');
        if (!token || !userId) {
          throw new Error('No authentication token found');
        }

        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/posts/user/${userId}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch posts');
        }

        const postsData = await response.json();
        console.log('Fetched posts:', postsData);
        setUserPosts(postsData);
      } catch (err) {
        console.error('Error fetching posts:', err.message);
      } finally {
        setPostsLoading(false);
      }
    };

    if (user) {
      fetchPosts();
    } else {
      setPostsLoading(false);
    }
  }, [user]);

  // Fetch following list
  useEffect(() => {
    const fetchFollowing = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const userId = localStorage.getItem('userId');
        if (!token || !userId) {
          throw new Error('No authentication token found');
        }

        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/follow/following/${userId}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch following list');
        }

        const followingData = await response.json();
        console.log('Fetched following list:', followingData);
        setFollowingList(followingData);
      } catch (err) {
        console.error('Error fetching following list:', err.message);
      } finally {
        setFollowingLoading(false);
      }
    };

    if (user) {
      fetchFollowing();
    } else {
      setFollowingLoading(false);
    }
  }, [user]);

  const tabs = ['Home', 'Lists', 'About'];

  const handleEditProfile = () => {
    console.log('Edit profile clicked');
    setIsEditModalOpen(true);
  };

  const handleProfileUpdate = async (updatedUserData) => {
    console.log('Profile updated successfully:', updatedUserData);
    // Refresh user data from auth context if available
    if (refreshUser) {
      await refreshUser();
    }
  };

  const handleUnfollow = async (userId) => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/follow/unfollow`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userIdToUnfollow: userId }),
      });

      if (!response.ok) {
        throw new Error('Failed to unfollow user');
      }

      setFollowingList(followingList.filter(user => user._id !== userId));
      console.log(`Unfollowed user ${userId}`);
    } catch (err) {
      console.error('Error unfollowing user:', err.message);
    }
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  // Show error state if fetch failed
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Failed to load profile: {error}</p>
          <Button onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  // Show error state if no user
  if (!user) {
    console.log('No user, redirecting to /auth');
    navigate('/auth');
    return null;
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Home':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-4">Recent Posts</h3>
              {postsLoading ? (
                <div className="text-center py-8 text-gray-500">
                  <p>Loading posts...</p>
                </div>
              ) : userPosts.length > 0 ? (
                <div className="space-y-4">
                  {userPosts.slice(0, 5).map((post) => (
                    <div key={post._id} className="border-b border-gray-200 pb-4 last:border-b-0">
                      <h4 className="font-medium text-gray-900 mb-2">{post.title}</h4>
                      <p className="text-gray-600 text-sm mb-2">{post.excerpt}</p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{post.readTime || '5'} min read</span>
                        <span>•</span>
                        <span>{post.likesCount || 0} likes</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No posts yet. Start writing to share your thoughts!</p>
                  <Button onClick={() => navigate('/create-post')} className="mt-2">
                    Create Your First Post
                  </Button>
                </div>
              )}
            </div>
          </div>
        );
      case 'Lists':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-4">Reading Lists</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div>
                    <h4 className="font-medium text-gray-900">Web Development</h4>
                    <p className="text-sm text-gray-600">12 stories</p>
                  </div>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div>
                    <h4 className="font-medium text-gray-900">Design Inspiration</h4>
                    <p className="text-sm text-gray-600">8 stories</p>
                  </div>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div>
                    <h4 className="font-medium text-gray-900">Startup Stories</h4>
                    <p className="text-sm text-gray-600">15 stories</p>
                  </div>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'About':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-4">About</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Bio</h4>
                  <p className="text-gray-600">{user.bio || 'No bio available.'}</p>
                </div>
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                  {user.location && (
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{user.location}</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>Joined {new Date(user.createdAt || user.joinedDate || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                  </div>
                  {user.website && (
                    <div className="flex items-center space-x-2">
                      <ExternalLink className="w-4 h-4" />
                      <a
                        href={user.website.startsWith('http') ? user.website : `https://${user.website}`}
                        className="text-purple-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {user.website.replace(/^https?:\/\//, '')}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-4">Statistics</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-semibold text-gray-900">{user.postsCount || userPosts.length}</div>
                  <div className="text-sm text-gray-600">Posts</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-semibold text-gray-900">{(user.followersCount || 0).toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-semibold text-gray-900">{user.followingCount || followingList.length}</div>
                  <div className="text-sm text-gray-600">Following</div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Add the DashboardHeader */}
      <DashboardHeader
        onNavigateToCreate={() => navigate('/create-post')}
        onNavigateToProfile={() => navigate('/dashboard')}
        onNavigateToDashboard={() => navigate('/dashboard')}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content - Left Side (3/4 width) */}
          <div className="lg:col-span-3 space-y-6">
            {/* User Header */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h1 className="text-3xl font-semibold text-gray-900 mb-6">{user.username}</h1>
              {/* Tab Navigation */}
              <div className="flex space-x-8 border-b border-gray-200">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 px-1 border-b-2 transition-colors ${
                      activeTab === tab
                        ? 'border-purple-600 text-purple-600 font-medium'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            {/* Tab Content */}
            {renderTabContent()}
          </div>

          {/* Right Sidebar - User Info & Following (1/4 width) */}
          <div className="space-y-6">
            {/* User Profile Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="text-center">
                {/* Profile Image */}
                <div className="flex justify-center mb-4">
                  <Avatar className="h-24 w-24">
                    {user.profileImage ? (
                      <img
                        src={buildImageUrl(user.profileImage)}
                        alt={user.username}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white text-2xl font-medium">
                        {user.username?.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </Avatar>
                </div>
                {/* Username */}
                <h2 className="font-semibold text-gray-900 mb-1">@{user.username}</h2>

                {/* Edit Profile Button */}
                <Button
                  onClick={handleEditProfile}
                  variant="outline"
                  className="w-full mb-4"
                  icon={<Edit3 className="w-4 h-4" />}
                >
                  Edit Profile
                </Button>

                {/* Enhanced Profile Fields Display */}
                <div className="space-y-4 text-left">
                  {user.bio && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-1">Bio</h4>
                      <p className="text-sm text-gray-600">{user.bio}</p>
                    </div>
                  )}

                  {/* Contact Information */}
                  <div className="space-y-3">
                    {user.email && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span>{user.email}</span>
                      </div>
                    )}

                    {user.location && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{user.location}</span>
                      </div>
                    )}

                    {user.website && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Globe className="w-4 h-4 text-gray-400" />
                        <a
                          href={user.website.startsWith('http') ? user.website : `https://${user.website}`}
                          className="text-purple-600 hover:underline truncate"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {user.website.replace(/^https?:\/\//, '')}
                        </a>
                      </div>
                    )}

                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>Joined {new Date(user.createdAt || user.joinedDate || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 text-center text-sm mt-6 pt-4 border-t">
                  <div>
                    <div className="font-semibold text-gray-900">{user.postsCount || userPosts.length}</div>
                    <div className="text-gray-600">Posts</div>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{(user.followersCount || 0).toLocaleString()}</div>
                    <div className="text-gray-600">Followers</div>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{user.followingCount || followingList.length}</div>
                    <div className="text-gray-600">Following</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Following Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Users className="w-5 h-5 text-purple-600" />
                <h3 className="font-medium text-gray-900">Following</h3>
                <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
                  {followingList.length}
                </span>
              </div>
              <div className="space-y-3">
                {followingLoading ? (
                  <div className="text-center py-4 text-gray-500">
                    <p>Loading following list...</p>
                  </div>
                ) : followingList.length > 0 ? (
                  followingList.slice(0, 4).map((followUser) => (
                    <div key={followUser._id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 min-w-0 flex-1">
                        <div className="relative">
                          <Avatar className="w-10 h-10">
                            {followUser.profileImage ? (
                              <img
                                src={buildImageUrl(followUser.profileImage)}
                                alt={followUser.username || followUser._id}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-r from-purple-400 to-blue-400 flex items-center justify-center text-white text-sm font-medium">
                                {(followUser.username || followUser._id)?.charAt(0).toUpperCase()}
                              </div>
                            )}
                          </Avatar>
                          {followUser.isOnline && (
                            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {followUser.username}
                          </p>
                          <p className="text-xs text-gray-600">
                            {(followUser.followersCount || 0).toLocaleString()} followers
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleUnfollow(followUser._id)}
                        className="text-xs text-gray-600 hover:text-gray-900"
                      >
                        Unfollow
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-gray-500">
                    <p className="text-sm">Not following anyone yet.</p>
                  </div>
                )}
              </div>
              {followingList.length > 4 && (
                <Button variant="ghost" size="sm" className="w-full mt-4 text-gray-600">
                  View all
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        user={user}
        onProfileUpdate={handleProfileUpdate}
      />

    </div>
  );
}













