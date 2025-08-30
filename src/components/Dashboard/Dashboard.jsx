import React, { useState } from 'react';
import { DashboardHeader } from './DashboardHeader'; // named export
import PostsFeed from './PostsFeed'; // default export
import LeftNavSidebar from './LeftNavSideBar'; // default export
import DashboardSidebar from './DashboardSideBar'; // default export
import { CreatePost } from './CreatePost'; // named export

export default function Dashboard() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [leftSidebarCollapsed, setLeftSidebarCollapsed] = useState(false);

  const handleNavigateToCreate = () => setCurrentView('create-post');
  const handleBackToDashboard = () => setCurrentView('dashboard');
  const toggleLeftSidebar = () => setLeftSidebarCollapsed(prev => !prev);

  if (currentView === 'create-post') {
    return (
      <div className="min-h-screen bg-gray-50">
        <CreatePost onBack={handleBackToDashboard} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader 
        onNavigateToCreate={handleNavigateToCreate} 
        onToggleLeftSidebar={toggleLeftSidebar} // Pass toggle function to header if you want toggle button there
      />
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* CSS Grid layout with 3 columns on lg and wider, 1 column stacked on smaller */}
        <div
          className={`grid grid-cols-1 ${
            leftSidebarCollapsed ? 'lg:grid-cols-[64px_1fr_256px]' : 'lg:grid-cols-[256px_1fr_256px]'
          } gap-8 min-h-[calc(100vh-72px)]`} // adjust height considering header height approx 72px
        >
          {/* Left Sidebar with collapse support */}
          <aside
            className={`bg-white border border-gray-200 rounded-lg overflow-hidden transition-all duration-300`}
            style={{ width: leftSidebarCollapsed ? '64px' : '256px' }}
          >
            <LeftNavSidebar collapsed={leftSidebarCollapsed} />
          </aside>

          {/* Main content area */}
          <main className="bg-white border border-gray-200 rounded-lg overflow-auto min-h-[600px]">
            <PostsFeed />
          </main>

          {/* Right Sidebar visible only on xl+ screens to keep smaller desktops clean */}
          <aside className="hidden xl:block bg-white border border-gray-200 rounded-lg overflow-auto w-64">
            <DashboardSidebar />
          </aside>
        </div>
      </div>
    </div>
  );
}



