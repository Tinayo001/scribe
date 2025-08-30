import React, { useState } from 'react';

// Icon components with Tailwind CSS classes
const HomeIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);
const LibraryIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
  </svg>
);
const UserIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);
const FileTextIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);
const BarChart3Icon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);
const UsersIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);
const PlusIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

// Hamburger Icon (three horizontal lines)
const HamburgerIcon = ({ onClick }) => (
  <button
    onClick={onClick}
    aria-label="Toggle navigation menu"
    className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-white shadow-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring focus:ring-purple-500"
  >
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  </button>
);

// Mock data for people the user is following
const followingUsers = [
  { _id: '1', username: 'sarah_writer', profileImage: null, followers: '2.3k', isOnline: true },
  { _id: '2', username: 'tech_blogger', profileImage: null, followers: '1.8k', isOnline: false },
  { _id: '3', username: 'design_guru', profileImage: null, followers: '5.1k', isOnline: true },
  { _id: '4', username: 'code_master', profileImage: null, followers: '3.7k', isOnline: false },
  { _id: '5', username: 'startup_stories', profileImage: null, followers: '4.2k', isOnline: true }
];

// Navigation items
const navigationItems = [
  { icon: HomeIcon, label: 'Home' },
  { icon: LibraryIcon, label: 'Library' },
  { icon: UserIcon, label: 'Profile' },
  { icon: FileTextIcon, label: 'Stories' },
  { icon: BarChart3Icon, label: 'Stats' }
];

export default function LeftNavSidebar({ className = '' }) {
  const [activeNav, setActiveNav] = useState('Home');
  const [followingList, setFollowingList] = useState(followingUsers);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleNavClick(label) {
    setActiveNav(label);
    // close sidebar on mobile when a navigation button is clicked
    setSidebarOpen(false);
  }

  function handleUnfollow(userId) {
    setFollowingList(prev => prev.filter(user => user._id !== userId));
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <>
      <HamburgerIcon onClick={toggleSidebar} />

      {/* Overlay when sidebar is open on small screens */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 z-40 lg:hidden"
          onClick={toggleSidebar}
          aria-hidden="true"
        />
      )}

      <div
        className={`
          fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 overflow-y-auto z-50 transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          lg:translate-x-0 lg:relative lg:sticky lg:top-0
          ${className}`}
      >
        <div className="p-6">
          {/* Navigation */}
          <nav className="space-y-2">
            {navigationItems.map(item => {
              const Icon = item.icon;
              const isActive = activeNav === item.label;
              return (
                <button
                  type="button"
                  key={item.label}
                  onClick={() => handleNavClick(item.label)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 text-left ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-50 to-blue-50 text-purple-700 border border-purple-200 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50 hover:shadow-sm'
                  }`}
                >
                  <Icon />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="my-6 border-t border-gray-200" />

          {/* Following Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-purple-25 to-blue-25 rounded-lg">
              <UsersIcon />
              <span className="font-medium text-gray-900">Following</span>
              <span className="ml-auto text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                {followingList.length}
              </span>
            </div>

            <div className="space-y-3">
              {followingList.slice(0, 5).map(user => (
                <div
                  key={user._id}
                  className="flex items-center justify-between px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <div className="relative">
                      <div className="w-8 h-8 rounded-full overflow-hidden">
                        {user.profileImage ? (
                          <img src={user.profileImage} alt={user.username} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-r from-purple-400 to-blue-400 flex items-center justify-center text-white text-xs font-medium">
                            {user.username.charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>
                      {user.isOnline && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900 truncate">{user.username}</p>
                      <p className="text-xs text-gray-500">{user.followers} followers</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleUnfollow(user._id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-xs text-gray-500 hover:text-gray-700 px-2 py-1 rounded hover:bg-gray-100"
                  >
                    Unfollow
                  </button>
                </div>
              ))}
            </div>

            <div className="px-4">
              <button className="w-full flex items-center justify-start px-2 py-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-colors" type="button">
                <PlusIcon />
                <span className="ml-2 text-sm">Discover writers</span>
              </button>
            </div>
          </div>

          <div className="my-6 border-t border-gray-200" />

          {/* Recently Read Section */}
          <div className="space-y-4">
            <h3 className="px-4 font-medium text-gray-900">Recently read</h3>
            <div className="space-y-2">
              <div className="px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <p className="text-sm font-medium text-gray-900 line-clamp-2 leading-snug">The Future of Web Development</p>
                <p className="text-xs text-gray-500 mt-1">by sarah_writer</p>
              </div>
              <div className="px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <p className="text-sm font-medium text-gray-900 line-clamp-2 leading-snug">Building Scalable Applications</p>
                <p className="text-xs text-gray-500 mt-1">by tech_blogger</p>
              </div>
            </div>
            <div className="px-4">
              <button className="w-full flex items-center justify-start px-2 py-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-colors text-xs" type="button">
                View all recently read
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


