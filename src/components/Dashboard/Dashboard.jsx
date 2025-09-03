import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PostsFeed from './PostsFeed';
import LeftNavSidebar from './LeftNavSideBar';
import DashboardSidebar from './DashboardSideBar';
import { CreatePost } from './CreatePost';
import { DashboardHeader } from './DashboardHeader'; 

export default function Dashboard() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [leftSidebarCollapsed, setLeftSidebarCollapsed] = useState(false);
  const navigate = useNavigate();

  const handleNavigateToCreate = () => setCurrentView('create-post');
  const handleNavigateToProfile = () => navigate('/profile');
  const handleBackToDashboard = () => setCurrentView('dashboard');
  const toggleLeftSidebar = () => setLeftSidebarCollapsed(prev => !prev);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Add the DashboardHeader */}
      <DashboardHeader 
        onNavigateToCreate={handleNavigateToCreate}
        onNavigateToProfile={handleNavigateToProfile}
        onNavigateToDashboard={handleBackToDashboard}
      />
      
      {currentView === 'create-post' ? (
        <div className="min-h-screen bg-gray-50">
          <CreatePost onBack={handleBackToDashboard} />
        </div>
      ) : (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          <div
            className={`grid grid-cols-1 ${
              leftSidebarCollapsed ? 'lg:grid-cols-[64px_1fr_256px]' : 'lg:grid-cols-[256px_1fr_256px]'
            } gap-8 min-h-[calc(100vh-72px)]`}
          >
            <aside
              style={{ width: leftSidebarCollapsed ? '64px' : '256px' }}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden transition-all duration-300"
            >
              <LeftNavSidebar collapsed={leftSidebarCollapsed} />
            </aside>
            <main className="bg-white border border-gray-200 rounded-lg overflow-auto min-h-[600px]">
              <PostsFeed />
            </main>
            <aside className="hidden xl:block bg-white border border-gray-200 rounded-lg overflow-auto w-64">
              <DashboardSidebar />
            </aside>
          </div>
        </div>
      )}
    </div>
  );
}

