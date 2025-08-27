import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Check, Play } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentStat, setCurrentStat] = useState(0);

  const stats = [
    { value: "2M+", label: "Active Writers" },
    { value: "50M+", label: "Stories Published" },
    { value: "100M+", label: "Monthly Readers" }
  ];

  // Animate entrance
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Animate stats counter
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100" />
      
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 40% 40%, rgba(99, 102, 241, 0.05) 0%, transparent 50%)`
        }}></div>
      </div>
      
      {/* Decorative floating elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '1s'}} />
      <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '0.5s'}} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className={`space-y-8 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 hover:bg-white/70 transition-all duration-300 cursor-pointer group">
              <Sparkles className="w-4 h-4 text-purple-600 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-sm font-medium text-gray-700">Where stories come to life</span>
            </div>
            
            {/* Main heading */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className={`block text-gray-900 transform transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}>
                  Write.
                </span>
                <span className={`block text-gray-900 transform transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`} style={{transitionDelay: '0.1s'}}>
                  Share.
                </span>
                <span className={`block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent transform transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`} style={{transitionDelay: '0.2s'}}>
                  Inspire.
                </span>
              </h1>
              
              <p className={`text-lg sm:text-xl text-gray-600 leading-relaxed max-w-lg transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`} style={{transitionDelay: '0.3s'}}>
                Join millions of writers and readers in a community where every story matters. 
                Create beautiful narratives, discover amazing content, and connect with fellow storytellers.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`} style={{transitionDelay: '0.4s'}}>
              <button className="group bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-purple-300">
                <span className="flex items-center justify-center">
                  Start Writing
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>
              
              <button className="group backdrop-blur-sm bg-white/80 hover:bg-white/90 border-2 border-white/20 hover:border-white/40 text-gray-700 hover:text-gray-900 font-semibold px-8 py-3 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-gray-200">
                <span className="flex items-center justify-center">
                  <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  Explore Stories
                </span>
              </button>
            </div>

            {/* Stats */}
            <div className={`flex items-center justify-between sm:justify-start sm:space-x-8 pt-8 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`} style={{transitionDelay: '0.5s'}}>
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className={`text-center transition-all duration-500 ${currentStat === index ? 'scale-110 text-purple-600' : 'scale-100'}`}
                >
                  <div className="text-xl sm:text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className={`relative transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`} style={{transitionDelay: '0.3s'}}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1743796055651-41c743ff2465?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3cml0aW5nJTIwd29ya3NwYWNlJTIwbGFwdG9wfGVufDF8fHx8MTc1NjIxMjM3MHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Modern writing workspace with laptop and creative setup"
                className="w-full h-[500px] sm:h-[600px] object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDYwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI2MDAiIGhlaWdodD0iNDAwIiBmaWxsPSJsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjNjY2NmZmLCAjYWE4OGZmKSIvPgo8cGF0aCBkPSJNMjUwIDE1MEgzNTBWMjUwSDI1MFYxNTBaIiBmaWxsPSJ3aGl0ZSIgZmlsbC1vcGFjaXR5PSIwLjMiLz4KPHN2Zz4K';
                }}
              />
              
              {/* Decorative gradient overlay */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
            </div>
            
            {/* Floating notification card */}
            <div className={`absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-md rounded-xl p-4 sm:p-6 border border-white/20 shadow-xl transition-all duration-700 hover:shadow-2xl hover:-translate-y-1 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`} style={{transitionDelay: '0.8s'}}>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center animate-pulse">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Story Published</p>
                  <p className="text-xs text-gray-600">Your story is now live!</p>
                </div>
              </div>
            </div>

            {/* Additional floating elements */}
            <div className="absolute top-4 right-4 w-4 h-4 bg-purple-400 rounded-full opacity-60 animate-ping"></div>
            <div className="absolute top-1/2 -right-2 w-3 h-3 bg-blue-400 rounded-full opacity-40 animate-pulse" style={{animationDelay: '1s'}}></div>
          </div>
        </div>
      </div>
    </section>
  );
}