import React, { useState } from 'react';

// Mock data for posts
const mockPosts = [
  {
    _id: '1',
    title: 'The Future of Web Development: Trends to Watch in 2024',
    content: 'Web development continues to evolve at a rapid pace. From new frameworks to innovative design patterns, developers need to stay ahead of the curve. In this comprehensive guide, we explore the most significant trends shaping the future of web development...',
    author: {
      _id: 'author1',
      username: 'sarah_dev',
      email: 'sarah@example.com',
      profileImage: null
    },
    createdAt: '2024-01-15T10:30:00Z',
    likesCount: 42,
    comments: [],
    image: null,
    tags: ['webdev', 'technology', 'trends']
  },
  {
    _id: '2',
    title: 'Building Scalable Applications with Modern Architecture',
    content: 'Scalability is crucial for modern applications. This article dives deep into architectural patterns that enable applications to grow seamlessly with user demand. We discuss microservices, serverless computing, and distributed systems...',
    author: {
      _id: 'author2',
      username: 'alex_architect',
      email: 'alex@example.com',
      profileImage: null
    },
    createdAt: '2024-01-14T15:45:00Z',
    likesCount: 28,
    comments: [{ _id: '1' }, { _id: '2' }],
    image: null,
    tags: ['architecture', 'scalability', 'backend']
  },
  {
    _id: '3',
    title: 'The Art of Clean Code: Best Practices for Maintainable Software',
    content: 'Writing clean, maintainable code is an art form that every developer should master. This comprehensive guide covers naming conventions, function design, and architectural principles that make code a joy to work with...',
    author: {
      _id: 'author3',
      username: 'code_craftsman',
      email: 'craft@example.com',
      profileImage: null
    },
    createdAt: '2024-01-13T09:20:00Z',
    likesCount: 67,
    comments: [{ _id: '1' }, { _id: '2' }, { _id: '3' }],
    image: null,
    tags: ['cleancode', 'bestpractices', 'software']
  },
  {
    _id: '4',
    title: 'Mastering React Hooks: A Complete Guide',
    content: 'React Hooks revolutionized how we write React components. From useState to custom hooks, this guide covers everything you need to know to become proficient with this powerful feature...',
    author: {
      _id: 'author4',
      username: 'react_guru',
      email: 'react@example.com',
      profileImage: null
    },
    createdAt: '2024-01-12T14:10:00Z',
    likesCount: 89,
    comments: [{ _id: '1' }],
    image: null,
    tags: ['react', 'hooks', 'frontend']
  }
];

// Pure React PostCard component with Tailwind CSS
function PostCard({
  post,
  hasLiked,
  isSaved,
  onToggleLike,
  onToggleSave,
  showDivider,
}) {
  return (
    <div>
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow transition">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
            {post.author.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <span className="font-semibold text-gray-900">{post.author.username}</span>
            <span className="mx-2 text-gray-400">•</span>
            <span className="text-gray-400 text-xs">
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
        <h3 className="text-lg font-bold mb-1 text-gray-900">{post.title}</h3>
        <p className="text-gray-700 mb-2">{post.content}</p>
        <div className="flex flex-wrap gap-2 mb-2">
          {post.tags.map(tag => (
            <span
              key={tag}
              className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-xs font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
        <div className="flex items-center space-x-4 mt-3">
          <button
            onClick={onToggleLike}
            className={`flex items-center text-sm font-medium ${hasLiked ? 'text-purple-600' : 'text-gray-500'} hover:text-purple-700 transition`}
          >
            <svg width="18" height="18" fill="currentColor" className="mr-1">
              <path d="M9 15.3l-1.45-1.32C4.4 10.36 2 8.28 2 5.5 2 3.5 3.5 2 5.5 2c.96 0 1.91.39 2.5 1.09A3.454 3.454 0 0 1 10.5 2C12.5 2 14 3.5 14 5.5c0 2.78-2.4 4.86-5.55 8.48L9 15.3z"/>
            </svg>
            {post.likesCount + (hasLiked ? 1 : 0)} Like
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
          <span className="text-gray-500 text-sm">
            {post.comments.length} Comment{post.comments.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>
      {showDivider && (
        <div className="my-6 h-px bg-gray-100" />
      )}
    </div>
  );
}

export default function PostsFeed() {
  const [posts] = useState(mockPosts);
  const [hasLikedMap, setHasLikedMap] = useState({});
  const [savedPostsMap, setSavedPostsMap] = useState({});

  const handleToggleLike = (postId) => {
    setHasLikedMap(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const handleToggleSave = (postId) => {
    setSavedPostsMap(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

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
            showDivider={index < posts.length - 1}
          />
        ))}
      </div>
    </div>
  );
}