import React, { useState } from 'react';
import { BookOpen, TrendingUp, Users, Plus, BarChart3 } from 'lucide-react';

// Mock data
const mockTopics = [
  'JavaScript', 'React', 'Web Development', 'Machine Learning', 
  'Design', 'Startup', 'Technology', 'Programming'
];

const mockUsers = [
  {
    _id: '1',
    username: 'tech_writer',
    bio: 'Frontend developer sharing insights about React and modern web development',
    profileImage: null,
    followersCount: 1250
  },
  {
    _id: '2',
    username: 'design_guru',
    bio: 'UX/UI designer passionate about creating beautiful user experiences',
    profileImage: null,
    followersCount: 890
  },
  {
    _id: '3',
    username: 'startup_founder',
    bio: 'Serial entrepreneur sharing lessons from building tech companies',
    profileImage: null,
    followersCount: 2100
  }
];

const mockReadingList = [
  { _id: '1', title: 'Understanding React Hooks in Depth', author: 'sarah_dev' },
  { _id: '2', title: 'Building Scalable Node.js Applications', author: 'backend_master' },
  { _id: '3', title: 'The Future of Web Design', author: 'design_visionary' }
];

function Button({ children, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center text-xs px-3 py-1 h-7 rounded-full transition-all duration-200 focus:outline-none ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function Avatar({ children, className = '' }) {
  return (
    <div className={`w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center ${className}`}>
      {children}
    </div>
  );
}

export default function DashboardSidebar() {
  const [followingMap, setFollowingMap] = useState({});
  const [followedTopics, setFollowedTopics] = useState({});

  const handleToggleFollow = (userId) => {
    setFollowingMap(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };

  const handleToggleTopicFollow = (topic) => {
    setFollowedTopics(prev => ({
      ...prev,
      [topic]: !prev[topic]
    }));
  };

  return (
    <div className="space-y-8 sticky top-24">
      {/* Recommended Topics */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center space-x-2 mb-4">
          <TrendingUp className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold text-gray-900">Recommended Topics</h3>
        </div>
        <div className="space-y-3">
          {mockTopics.slice(0, 6).map((topic) => (
            <div key={topic} className="flex items-center justify-between">
              <span className="text-gray-500 text-sm">{topic}</span>
              <Button
                onClick={() => handleToggleTopicFollow(topic)}
                className={
                  followedTopics[topic]
                    ? 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                }
              >
                {followedTopics[topic] ? 'Following' : 'Follow'}
              </Button>
            </div>
          ))}
        </div>
        <Button
          className="w-full mt-4 text-purple-600 hover:text-purple-700 hover:bg-purple-50"
        >
          See more topics
        </Button>
      </div>

      {/* Who to Follow */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center space-x-2 mb-4">
          <Users className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-900">Who to Follow</h3>
        </div>
        <div className="space-y-4">
          {mockUsers.map((user) => (
            <div key={user._id} className="flex items-start space-x-3">
              <Avatar>
                <div className="w-full h-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white text-sm font-medium">
                  {user.username.charAt(0).toUpperCase()}
                </div>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-gray-900 font-medium text-sm">{user.username}</p>
                <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                  {user.bio}
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  {user.followersCount.toLocaleString()} followers
                </p>
              </div>
              <Button
                onClick={() => handleToggleFollow(user._id)}
                className={
                  followingMap[user._id]
                    ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                }
              >
                {followingMap[user._id] ? 'Following' : 'Follow'}
              </Button>
            </div>
          ))}
        </div>
        <Button
          className="w-full mt-4 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
        >
          See more suggestions
        </Button>
      </div>

      {/* Reading List */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold text-gray-900">Reading List</h3>
          </div>
          <Button
            className="h-6 w-6 p-0 text-gray-500 hover:text-gray-900"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        <div className="space-y-3">
          {mockReadingList.map((item) => (
            <div key={item._id} className="group cursor-pointer">
              <p className="text-gray-900 text-sm font-medium leading-tight group-hover:text-purple-600 transition-colors">
                {item.title}
              </p>
              <p className="text-gray-500 text-xs mt-1">by {item.author}</p>
            </div>
          ))}
        </div>
        <Button
          className="w-full mt-4 text-green-600 hover:text-green-700 hover:bg-green-50"
        >
          View all saved stories
        </Button>
      </div>

      {/* Stats Card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center space-x-2 mb-4">
          <BarChart3 className="w-5 h-5 text-orange-600" />
          <h3 className="font-semibold text-gray-900">Your Stats</h3>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Stories read this week</span>
            <span className="text-gray-900 font-medium">12</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Minutes read</span>
            <span className="text-gray-900 font-medium">245</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Authors followed</span>
            <span className="text-gray-900 font-medium">28</span>
          </div>
        </div>
      </div>
    </div>
  );
}