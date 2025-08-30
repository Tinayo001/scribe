import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Format date helper
const formatPostDate = (dateString) => {
  const postDate = new Date(dateString);
  const now = new Date();
  const diffInMilliseconds = now.getTime() - postDate.getTime();
  const diffInMinutes = Math.floor(diffInMilliseconds / (1000 * 60));
  const diffInHours = Math.floor(diffInMilliseconds / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInMilliseconds / (1000 * 60 * 60 * 24));

  if (diffInMinutes < 1) return "Just now";
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  if (diffInHours < 24) return `${diffInHours}h ago`;
  if (diffInDays < 7) return `${diffInDays}d ago`;
  return postDate.toLocaleDateString();
};

// Comments Sidebar Component
function CommentsSidebar({ isOpen, onClose, comments, onAddComment, postId }) {
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || isSubmitting) return;

    try {
      setIsSubmitting(true);
      const token = localStorage.getItem('authToken');
      
      if (!token) {
        alert('Please login to comment');
        return;
      }

      const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify({
          content: newComment.trim()
        }),
      });

      if (response.ok) {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          const responseData = await response.json();
          onAddComment(responseData.comment || responseData || {
            _id: Date.now().toString(),
            author: { username: 'You' },
            content: newComment.trim(),
            createdAt: new Date().toISOString(),
            likesCount: 0
          });
          setNewComment('');
        } else {
          console.error('Server returned non-JSON response for comment creation');
          alert('Failed to post comment. Server error.');
        }
      } else {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          const errorData = await response.json();
          alert(`Failed to post comment: ${errorData.error || errorData.message || 'Unknown error'}`);
        } else {
          alert(`Failed to post comment: ${response.status} ${response.statusText}`);
        }
      }
    } catch (err) {
      console.error('Error posting comment:', err);
      alert('Failed to post comment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmitComment(e);
    }
  };

  return (
    <>


      {/* Sidebar */}
      <div className={`fixed inset-y-0 right-0 w-full sm:w-96 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Comments ({comments.length})
            </h3>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition p-1"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Comment Input */}
          <div className="p-6 border-b border-gray-200">
            <form onSubmit={handleSubmitComment} className="space-y-4">
              <textarea
                placeholder="Write a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyDown={handleKeyPress}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">
                  Press Cmd+Enter to post
                </p>
                <button
                  type="submit"
                  disabled={!newComment.trim() || isSubmitting}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-medium transition"
                >
                  {isSubmitting ? 'Posting...' : 'Post'}
                </button>
              </div>
            </form>
          </div>

          {/* Comments List */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6 space-y-6">
              {comments.length === 0 ? (
                <div className="text-center py-8">
                  <svg className="w-12 h-12 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <p className="text-gray-500">No comments yet</p>
                  <p className="text-sm text-gray-400">Be the first to share your thoughts!</p>
                </div>
              ) : (
                comments.map((comment, index) => (
                  <div key={comment._id} className="space-y-3">
                    <div className="flex items-start space-x-3">
                      {/* Avatar */}
                      <div className="w-8 h-8 flex-shrink-0">
                        {comment.author?.profileImage ? (
                          <img 
                            src={comment.author.profileImage.startsWith('http') 
                              ? comment.author.profileImage 
                              : `http://localhost:5000/${comment.author.profileImage.replace(/^\/+/, '')}`}
                            alt={comment.author.username}
                            className="w-full h-full object-cover rounded-full"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextElementSibling.style.display = 'flex';
                            }}
                          />
                        ) : null}
                        <div className={`w-full h-full bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white text-xs font-medium ${
                          comment.author?.profileImage ? 'hidden' : 'flex'
                        }`}>
                          {comment.author?.username?.charAt(0).toUpperCase() || 'A'}
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <p className="text-sm font-medium text-gray-900">
                            {comment.author?.username || 'Anonymous'}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatPostDate(comment.createdAt)}
                          </p>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {comment.content}
                        </p>
                        <div className="flex items-center space-x-4 mt-2">
                          <button className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition-colors">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            <span className="text-xs">{comment.likesCount || 0}</span>
                          </button>
                          <button className="text-xs text-gray-500 hover:text-gray-700 transition-colors">
                            Reply
                          </button>
                        </div>
                      </div>
                    </div>
                    {index < comments.length - 1 && (
                      <div className="border-b border-gray-100" />
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Main Single Post Component
export default function SinglePost() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasLiked, setHasLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [comments, setComments] = useState([]);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [loadingComments, setLoadingComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  // Fetch comments for the post
  const fetchComments = async () => {
    try {
      setLoadingComments(true);
      const token = localStorage.getItem('authToken');
      
      const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
        },
        credentials: 'include',
      });

      if (response.ok) {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          const data = await response.json();
          setComments(data.comments || data || []);
        } else {
          console.error('Server returned non-JSON response');
          setComments([]);
        }
      } else {
        console.error(`Failed to fetch comments: ${response.status} ${response.statusText}`);
        setComments([]);
      }
    } catch (err) {
      console.error('Error fetching comments:', err);
      setComments([]);
    } finally {
      setLoadingComments(false);
    }
  };

  // Fetch single post
  const fetchPost = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      
      const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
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
      setPost(data);
      
      // Fetch like state if user is logged in
      if (token) {
        fetchUserLikeState();
      }
      
      setError(null);
    } catch (err) {
      console.error('Error fetching post:', err);
      setError('Failed to load post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch user's like state for this post
  const fetchUserLikeState = async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) return;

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
        setHasLiked(data.hasLiked || false);
      }
    } catch (err) {
      console.error('Error checking like state:', err);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [postId]);

  // Fetch comments when component loads
  useEffect(() => {
    fetchComments();
  }, [postId]);

  const handleBack = () => {
    navigate(-1); // Go back to previous page
  };

  const handleToggleLike = async () => {
    try {
      const token = localStorage.getItem('authToken');
      
      if (!token) {
        alert('Please login to like posts');
        return;
      }

      const method = hasLiked ? 'DELETE' : 'POST';
      const response = await fetch(`${API_BASE_URL}/likes/${postId}`, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
      });

      if (response.ok) {
        const responseData = await response.json();
        setHasLiked(!hasLiked);
        
        // Update post like count
        setPost(prevPost => ({
          ...prevPost,
          likesCount: responseData.likesCount || responseData.likeCount || 
                      (hasLiked ? Math.max((prevPost.likesCount || 0) - 1, 0) : (prevPost.likesCount || 0) + 1)
        }));
      }
    } catch (err) {
      console.error('Error toggling like:', err);
    }
  };

  const handleToggleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.content.substring(0, 100) + '...',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleAddComment = (newCommentData) => {
    setComments(prev => [newCommentData, ...prev]);
    // Update post comment count if needed
    setPost(prevPost => ({
      ...prevPost,
      commentsCount: (prevPost.commentsCount || 0) + 1,
    }));
  };

  const handleSubmitInlineComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || isSubmitting) return;

    try {
      setIsSubmitting(true);
      const token = localStorage.getItem('authToken');
      
      if (!token) {
        alert('Please login to comment');
        return;
      }

      const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify({
          content: newComment.trim()
        }),
      });

      if (response.ok) {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          const responseData = await response.json();
          handleAddComment(responseData.comment || responseData || {
            _id: Date.now().toString(),
            author: { username: 'You' },
            content: newComment.trim(),
            createdAt: new Date().toISOString(),
            likesCount: 0
          });
          setNewComment('');
        } else {
          console.error('Server returned non-JSON response for comment creation');
          alert('Failed to post comment. Server error.');
        }
      } else {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          const errorData = await response.json();
          alert(`Failed to post comment: ${errorData.error || errorData.message || 'Unknown error'}`);
        } else {
          alert(`Failed to post comment: ${response.status} ${response.statusText}`);
        }
      }
    } catch (err) {
      console.error('Error posting comment:', err);
      alert('Failed to post comment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmitInlineComment(e);
    }
  };

  const handleToggleFollow = () => {
    setIsFollowing(!isFollowing);
    // TODO: Implement actual follow/unfollow API call
  };

  const handleCloseComments = () => {
    setIsCommentsOpen(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header Skeleton */}
        <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-gray-300 rounded animate-pulse"></div>
                <div className="w-12 h-4 bg-gray-300 rounded animate-pulse"></div>
              </div>
              <div className="w-20 h-8 bg-gray-300 rounded animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Content Skeleton */}
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 bg-gray-300 rounded-full animate-pulse"></div>
              <div>
                <div className="w-32 h-5 bg-gray-300 rounded mb-2 animate-pulse"></div>
                <div className="w-24 h-4 bg-gray-300 rounded animate-pulse"></div>
              </div>
            </div>
            <div className="w-3/4 h-8 bg-gray-300 rounded mb-6 animate-pulse"></div>
            <div className="space-y-3">
              <div className="w-full h-4 bg-gray-300 rounded animate-pulse"></div>
              <div className="w-full h-4 bg-gray-300 rounded animate-pulse"></div>
              <div className="w-2/3 h-4 bg-gray-300 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl border border-gray-200 p-8 shadow text-center max-w-md">
          <p className="text-red-500 mb-4">{error || 'Post not found'}</p>
          <button 
            onClick={handleBack}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const imageUrl = extractImageFromContent(post.content);
  const cleanedContent = cleanContent(post.content);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="flex items-center text-gray-600 hover:text-gray-900 transition"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" className="mr-2">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            
            <button
              onClick={() => setIsCommentsOpen(true)}
              className="flex items-center text-gray-600 hover:text-gray-900 transition"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Comments ({comments.length})
            </button>
          </div>
        </div>
      </header>

      {/* Main Content - Medium-style: stays full width, no compression */}
      <main className={`container mx-auto px-4 py-8 max-w-4xl transition-all duration-300 ${
        isCommentsOpen ? 'opacity-75' : 'opacity-100'
      }`}>
        <article className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
          {/* Author Info */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              {/* Avatar */}
              <div className="w-12 h-12">
                {post.author?.profileImage ? (
                  <img 
                    src={post.author.profileImage.startsWith('http') 
                      ? post.author.profileImage 
                      : `http://localhost:5000/${post.author.profileImage.replace(/^\/+/, '')}`}
                    alt={post.author.username}
                    className="w-full h-full object-cover rounded-full border-2 border-gray-200"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div className={`w-full h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-medium ${
                  post.author?.profileImage ? 'hidden' : 'flex'
                }`}>
                  {post.author?.username?.charAt(0).toUpperCase() || 'A'}
                </div>
              </div>
              
              <div>
                <p className="text-gray-900 font-medium text-lg">{post.author?.username || 'Anonymous'}</p>
                <p className="text-gray-500">{formatPostDate(post.createdAt)}</p>
              </div>
            </div>

            <button
              onClick={handleToggleFollow}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                isFollowing 
                  ? 'text-gray-600 hover:text-gray-700 border border-gray-300 hover:bg-gray-50' 
                  : 'text-purple-600 hover:text-purple-700 border border-purple-600 hover:bg-purple-50'
              }`}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-semibold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Featured Image */}
          {imageUrl && (
            <div className="mb-8">
              <img 
                src={imageUrl.startsWith('http') 
                  ? imageUrl 
                  : `http://localhost:5000${imageUrl}`}
                alt={post.title || 'Post image'}
                className="w-full h-80 object-cover rounded-lg"
                onError={(e) => {
                  console.error('Failed to load image:', e.target.src);
                  e.target.style.display = 'none';
                }}
              />
            </div>
          )}

          {/* Content */}
          <div className="mb-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap">
                {cleanedContent}
              </p>
            </div>
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            <div className="flex items-center space-x-8">
              <button
                onClick={handleToggleLike}
                className={`flex items-center space-x-2 transition-colors ${
                  hasLiked 
                    ? 'text-red-500 hover:text-red-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <svg className={`w-6 h-6 ${hasLiked ? 'fill-current' : ''}`} fill={hasLiked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span>{post.likesCount || 0}</span>
              </button>

              <button 
                onClick={() => setIsCommentsOpen(true)}
                className="flex items-center space-x-2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>{comments.length}</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center space-x-2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
              </button>
            </div>

            <button
              onClick={handleToggleSave}
              className={`transition-colors ${
                isSaved 
                  ? 'text-blue-500 hover:text-blue-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <svg className={`w-6 h-6 ${isSaved ? 'fill-current' : ''}`} fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
          </div>

          {/* Responses Section */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Responses ({comments.length})
            </h3>
            
            {/* Comment Input */}
            <div className="mb-8">
              <form onSubmit={handleSubmitInlineComment} className="space-y-4">
                <textarea
                  placeholder="Write a response..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyDown={handleKeyPress}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-500">
                    Press Cmd+Enter to post
                  </p>
                  <button
                    type="submit"
                    disabled={!newComment.trim() || isSubmitting}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium transition"
                  >
                    {isSubmitting ? 'Posting...' : 'Post Response'}
                  </button>
                </div>
              </form>
            </div>

            {comments.length > 0 && (
              <div className="space-y-6">
                {comments.slice(0, 4).map((comment, index) => (
                  <div key={comment._id} className="flex items-start space-x-4">
                    {/* Avatar */}
                    <div className="w-10 h-10 flex-shrink-0">
                      {comment.author?.profileImage ? (
                        <img 
                          src={comment.author.profileImage.startsWith('http') 
                            ? comment.author.profileImage 
                            : `http://localhost:5000/${comment.author.profileImage.replace(/^\/+/, '')}`}
                          alt={comment.author.username}
                          className="w-full h-full object-cover rounded-full"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextElementSibling.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div className={`w-full h-full bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white text-sm font-medium ${
                        comment.author?.profileImage ? 'hidden' : 'flex'
                      }`}>
                        {comment.author?.username?.charAt(0).toUpperCase() || 'A'}
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <p className="font-medium text-gray-900">
                          {comment.author?.username || 'Anonymous'}
                        </p>
                        <p className="text-sm text-gray-500">
                          {formatPostDate(comment.createdAt)}
                        </p>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        {comment.content}
                      </p>
                      <div className="flex items-center space-x-4 mt-3">
                        <button className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                          <span className="text-sm">{comment.likesCount || 0}</span>
                        </button>
                        <button className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                          Reply
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {comments.length > 4 && (
                  <div className="mt-6">
                    <button
                      onClick={() => setIsCommentsOpen(true)}
                      className="w-full py-3 text-center text-purple-600 hover:text-purple-700 font-medium border border-purple-200 hover:border-purple-300 rounded-lg transition-colors"
                    >
                      See more responses ({comments.length - 4} more)
                    </button>
                  </div>
                )}

                {comments.length <= 4 && comments.length > 0 && (
                  <div className="mt-6">
                    <button
                      onClick={() => setIsCommentsOpen(true)}
                      className="w-full py-3 text-center text-purple-600 hover:text-purple-700 font-medium border border-purple-200 hover:border-purple-300 rounded-lg transition-colors"
                    >
                      View all responses
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </article>
      </main>

      {/* Comments Sidebar */}
      <CommentsSidebar
        isOpen={isCommentsOpen}
        onClose={handleCloseComments}
        comments={comments}
        onAddComment={handleAddComment}
        postId={postId}
      />
    </div>
  );
}