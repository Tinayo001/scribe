import React, { useState } from 'react';
import { DashboardHeader } from './DashboardHeader'; // <-- named import!
import PostsFeed from './PostsFeed';
import DashboardSideBar from './DashboardSideBar';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
          <div className="flex-1 max-w-4xl">
            <PostsFeed />
          </div>
          <div className="w-full lg:w-80 flex-shrink-0">
            <DashboardSideBar />
          </div>
        </div>
      </div>
    </div>
  );
}