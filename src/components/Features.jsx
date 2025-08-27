import React from 'react';
import { BookOpen, Users, Zap, Heart, TrendingUp, Shield, Check } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: BookOpen,
      title: "Distraction-Free Writing",
      description: "Focus on what matters most - your words. Our clean, minimal editor helps you concentrate on crafting beautiful stories.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Users,
      title: "Vibrant Community",
      description: "Connect with fellow writers and readers. Share feedback, discover new voices, and build meaningful relationships.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Zap,
      title: "Instant Publishing",
      description: "Share your stories with the world in seconds. No complicated setup, no waiting - just write and publish.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Heart,
      title: "Engage Your Audience",
      description: "Build a loyal readership with powerful engagement tools. Track your story's performance and connect with readers.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: TrendingUp,
      title: "Grow Your Reach",
      description: "Our intelligent recommendation system helps readers discover your content and grow your audience organically.",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: Shield,
      title: "Your Content, Your Rights",
      description: "Maintain full ownership of your work. We're here to amplify your voice, not own it.",
      color: "from-teal-500 to-blue-500"
    }
  ];

  const checklistItems = [
    "Rich text editor with multimedia support",
    "Advanced analytics and insights", 
    "Monetization opportunities"
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            <span className="text-gray-900">Everything you need to</span>
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              tell your story
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Whether you're a seasoned author or just starting your writing journey, 
            we provide all the tools and community support you need to succeed.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index} 
                className="group hover:shadow-xl hover:shadow-purple-100/50 transition-all duration-300 rounded-xl border border-gray-100 bg-gradient-to-br from-white to-gray-50/50 backdrop-blur-sm p-8 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom section with image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 leading-tight">
              Join the future of
              <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                digital storytelling
              </span>
            </h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our platform combines the best of traditional publishing with modern technology. 
              Create, share, and monetize your stories while building genuine connections with readers worldwide.
            </p>
            <div className="space-y-4">
              {checklistItems.map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1612907260223-2c7aff7a7d3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdyaXRpbmclMjBtaW5pbWFsfGVufDF8fHx8MTc1NjIxMjM3MHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Creative writing workspace showing a person writing in a modern, minimalist environment"
                className="w-full h-[400px] object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDQwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNTAgMTUwSDI1MFYyNTBIMTUwVjE1MFoiIGZpbGw9IiNEMUQ1REIiLz4KPC9zdmc+';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full blur-xl opacity-30"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full blur-xl opacity-20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}