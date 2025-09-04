import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate

// API base URL from Vite environment variables
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Pure React PostCard component with Tailwind CSS
function PostCard({
  post,
  hasLiked,
  isSaved,
  onToggleLike,
  onToggleSave,
  showDivider,
  onPostClick, // Add new prop for handling post click
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Extract image from markdown content if it exists
  const extractImageFromContent = (content) => {
    const imageRegex = /!\[Image\]\(([^)]+)\)/;
    const match = content.match(imageRegex);
    return match ? match[1] : null;
  };

  // Clean content by removing the image markdown
  const cleanContent = (content) => {
    return content.replace(/!\[Image\]\([^)]+\)/g, '').trim();
  };

  // Truncate content to specified number of lines
  const truncateContent = (content, maxLines = 3) => {
    const words = content.split(' ');
    const wordsPerLine = 12;
    const maxWords = maxLines * wordsPerLine;
    
    if (words.length <= maxWords) {
      return content;
    }
    
    return words.slice(0, maxWords).join(' ') + '...';
  };

  // Helper function to get comment count from different possible data structures
  const getCommentCount = (post) => {
    // Check if commentCount field exists (preferred - this is what our backend now sends)
    if (typeof post.commentCount === 'number') {
      return post.commentCount;
    }
    
    // Check if commentsCount field exists (from post model)
    if (typeof post.commentsCount === 'number') {
      return post.commentsCount;
    }
    
    // Check if comments array exists and has length
    if (Array.isArray(post.comments)) {
      return post.comments.length;
    }
    
    // Check if comments is a number (some backends send count as comments field)
    if (typeof post.comments === 'number') {
      return post.comments;
    }
    
    // Default to 0
    return 0;
  };

  const imageUrl = extractImageFromContent(post.content);
  const cleanedContent = cleanContent(post.content);
  const commentCount = getCommentCount(post);
  
  const needsTruncation = cleanedContent.split(' ').length > 36;
  const displayContent = isExpanded || !needsTruncation 
    ? cleanedContent 
    : truncateContent(cleanedContent, 3);

  return (
    <div>
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow transition">
        <div className="flex items-center space-x-3 mb-2">
          {post.author?.profileImage ? (
            <img 
              src={post.author.profileImage.startsWith('http') 
                ? post.author.profileImage 
                : `http://localhost:5000/${post.author.profileImage.replace(/^\/+/, '')}`}
              alt={`${post.author.username || 'User'}'s profile`}
              className="w-9 h-9 rounded-full object-cover border-2 border-gray-200"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextElementSibling.style.display = 'flex';
              }}
            />
          ) : null}
          
          <div 
            className={`w-9 h-9 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold ${
              post.author?.profileImage ? 'hidden' : 'flex'
            }`}
          >
            {post.author?.username?.charAt(0).toUpperCase() || 'A'}
          </div>
          
          <div>
            <span className="font-semibold text-gray-900">
              {post.author?.username || 'Anonymous'}
            </span>
            <span className="mx-2 text-gray-400">•</span>
            <span className="text-gray-400 text-xs">
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className={`flex ${imageUrl ? 'gap-4' : ''}`}>
          <div className={`${imageUrl ? 'flex-1' : 'w-full'}`}>
            <h3 
              className="text-lg font-bold mb-1 text-gray-900 cursor-pointer hover:text-purple-600 transition" 
              onClick={() => onPostClick(post._id)} // Add click handler
            >
              {post.title}
            </h3>
            <div>
              <p className="text-gray-700 mb-2 leading-relaxed">{displayContent}</p>
              
              {needsTruncation && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-purple-600 hover:text-purple-700 text-sm font-medium transition-colors duration-200"
                >
                  {isExpanded ? 'Read less' : 'Read more'}
                </button>
              )}
            </div>
            
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {post.tags.map(tag => (
                  <span
                    key={tag}
                    className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-xs font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {imageUrl && (
            <div className="w-36 h-26 flex-shrink-0">
              <img 
                src={imageUrl.startsWith('http') 
                  ? imageUrl 
                  : `http://localhost:5000${imageUrl}`}
                alt={post.title || 'Post image'}
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error('Failed to load image. Tried URL:', e.target.src);
                  console.error('Original image path:', imageUrl);
                  e.target.style.display = 'none';
                }}
                onLoad={() => {
                  console.log('Image loaded successfully!', imageUrl);
                }}
              />
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-4 mt-4">
          <button
            onClick={onToggleLike}
            className={`flex items-center text-sm font-medium ${hasLiked ? 'text-purple-600' : 'text-gray-500'} hover:text-purple-700 transition`}
          >
            <svg width="18" height="18" fill="currentColor" className="mr-1">
              <path d="M9 15.3l-1.45-1.32C4.4 10.36 2 8.28 2 5.5 2 3.5 3.5 2 5.5 2c.96 0 1.91.39 2.5 1.09A3.454 3.454 0 0 1 10.5 2C12.5 2 14 3.5 14 5.5c0 2.78-2.4 4.86-5.55 8.48L9 15.3z"/>
            </svg>
            {post.likeCount || 0} Like{(post.likeCount || 0) !== 1 ? 's' : ''}
          </button>
          <button
            onClick={onToggleSave}
            className={`flex items-center text-sm font-medium ${isSaved ? 'text-blue-600' : 'text-gray-500'} hover:text-blue-700 transition`}
          >
            <svg width="18" height="18" fill="currentColor" className="mr-1">
              <path d="M6 2a2 2 0 0 0-2 2v12l6-3 6 3V4a2 2 0 0 0-2-2H6z"/>
            </svg>
            {isSaved ? "Saved" : "Save"}
          </button>
          
          {/* Updated comment display with clickable button and better styling */}
          <button
            onClick={() => onPostClick(post._id)}
            className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-700 transition cursor-pointer"
          >
            <svg width="18" height="18" fill="currentColor" className="mr-1">
              <path d="M8 2C4.7 2 2 4.7 2 8c0 1.9.9 3.7 2.4 4.9L3 16l3.1-1.4c.9.3 1.9.4 2.9.4 3.3 0 6-2.7 6-6S11.3 2 8 2z"/>
            </svg>
            {commentCount} Comment{commentCount !== 1 ? 's' : ''}
          </button>
        </div>
      </div>
      {showDivider && (
        <div className="my-6 h-px bg-gray-200" />
      )}
    </div>
  );
}

export default function PostsFeed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasLikedMap, setHasLikedMap] = useState({});
  const [savedPostsMap, setSavedPostsMap] = useState({});
  const navigate = useNavigate(); // Add useNavigate hook

  // Fetch posts from database
  const fetchPosts = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      
      const response = await fetch(`${API_BASE_URL}/posts`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
        },
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const postsData = Array.isArray(data) ? data : data.posts || [];
      
      // Debug logging to see what data structure we're getting
      postsData.forEach((post, index) => {
        console.log(`Post ${index + 1}:`, {
          title: post.title,
          hasImage: !!post.image,
          imageValue: post.image,
          imageType: typeof post.image,
          commentCount: post.commentCount,
          commentsArray: post.comments,
          commentsLength: Array.isArray(post.comments) ? post.comments.length : 'Not an array'
        });
      });
      
      setPosts(postsData);
      
      if (token && postsData.length > 0) {
        fetchUserLikeStates(postsData.map(post => post._id));
      }
      
      setError(null);
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError('Failed to load posts. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch user's like states for posts
  const fetchUserLikeStates = async (postIds) => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token || postIds.length === 0) return;

      const likeStates = {};
      
      const likeChecks = postIds.map(async (postId) => {
        try {
          const response = await fetch(`${API_BASE_URL}/likes/${postId}/user`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`,
            },
            credentials: 'include',
          });
          
          if (response.ok) {
            const data = await response.json();
            likeStates[postId] = data.hasLiked || false;
          } else {
            likeStates[postId] = false;
          }
        } catch (err) {
          console.error(`Error checking like state for post ${postId}:`, err);
          likeStates[postId] = false;
        }
      });

      await Promise.all(likeChecks);
      setHasLikedMap(likeStates);
      
    } catch (err) {
      console.error('Error fetching like states:', err);
    }
  };

  // Load posts on component mount
  useEffect(() => {
    fetchPosts();
  }, []);

  const handleToggleLike = async (postId) => {
    try {
      const token = localStorage.getItem('authToken');
      
      if (!token) {
        alert('Please login to like posts');
        return;
      }

      const isCurrentlyLiked = hasLikedMap[postId];

      if (isCurrentlyLiked) {
        await handleUnlike(postId);
      } else {
        await handleLike(postId);
      }
    } catch (err) {
      console.error('Error toggling like:', err);
    }
  };

  const handleLike = async (postId) => {
    try {
      const token = localStorage.getItem('authToken');
      
      const response = await fetch(`${API_BASE_URL}/likes/${postId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
      });

      if (response.ok) {
        const responseData = await response.json();
        console.log('Like response:', responseData);
        
        setHasLikedMap(prev => ({
          ...prev,
          [postId]: true
        }));

        setPosts(prevPosts => 
          prevPosts.map(post => 
            post._id === postId 
              ? { 
                  ...post, 
                  likeCount: responseData.likesCount || responseData.likeCount || (post.likeCount || 0) + 1
                }
              : post
          )
        );
      } else {
        const errorData = await response.json();
        
        if (errorData.error === "You already liked this post") {
          setHasLikedMap(prev => ({
            ...prev,
            [postId]: true
          }));
          console.log('Post was already liked, updated local state');
        } else {
          console.error('Like API error:', errorData);
          alert(`Failed to like post: ${errorData.error || 'Unknown error'}`);
        }
      }
    } catch (err) {
      console.error('Error liking post:', err);
    }
  };

  const handleUnlike = async (postId) => {
    try {
      const token = localStorage.getItem('authToken');
      
      const response = await fetch(`${API_BASE_URL}/likes/${postId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
      });

      if (response.ok) {
        const responseData = await response.json();
        console.log('Unlike response:', responseData);
        
        setHasLikedMap(prev => ({
          ...prev,
          [postId]: false
        }));

        setPosts(prevPosts => 
          prevPosts.map(post => 
            post._id === postId 
              ? { 
                  ...post, 
                  likeCount: responseData.likesCount !== undefined 
                    ? responseData.likesCount 
                    : responseData.likeCount !== undefined
                    ? responseData.likeCount
                    : Math.max((post.likeCount || 0) - 1, 0)
                }
              : post
          )
        );
      } else {
        const errorData = await response.json();
        
        if (errorData.error === "You haven't liked this post") {
          setHasLikedMap(prev => ({
            ...prev,
            [postId]: false
          }));
          console.log('Post was not liked, updated local state');
        } else {
          console.error('Unlike API error:', errorData);
          alert(`Failed to unlike post: ${errorData.error || 'Unknown error'}`);
        }
      }
    } catch (err) {
      console.error('Error unliking post:', err);
    }
  };

  const handleToggleSave = (postId) => {
    setSavedPostsMap(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  // Handle post click to navigate to single post view
  const handlePostClick = (postId) => {
    navigate(`/posts/${postId}`);
  };

  // Loading state
  if (loading) {
    return (
      <div className="space-y-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your Feed</h2>
          <p className="text-gray-500">Loading posts...</p>
        </div>
        <div className="space-y-6">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-6 shadow animate-pulse">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-gray-300"></div>
                <div>
                  <div className="h-4 bg-gray-300 rounded w-24 mb-1"></div>
                  <div className="h-3 bg-gray-300 rounded w-16"></div>
                </div>
              </div>
              <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
              <div className="h-4 bg-gray-300 rounded w-5/6"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your Feed</h2>
          <p className="text-red-500">{error}</p>
          <button 
            onClick={fetchPosts}
            className="mt-4 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (posts.length === 0) {
    return (
      <div className="space-y-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your Feed</h2>
          <p className="text-gray-500">No posts available yet.</p>
        </div>
      </div>
    );
  }

  // Main render
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your Feed</h2>
        <p className="text-gray-500">Discover stories from writers you follow</p>
      </div>

      <div className="space-y-6">
        {posts.map((post, index) => (
          <PostCard
            key={post._id}
            post={post}
            hasLiked={!!hasLikedMap[post._id]}
            isSaved={!!savedPostsMap[post._id]}
            onToggleLike={() => handleToggleLike(post._id)}
            onToggleSave={() => handleToggleSave(post._id)}
            onPostClick={handlePostClick} // Pass the click handler
            showDivider={index < posts.length - 1}
          />
        ))}
      </div>
    </div>
  );
}