import React from 'react';
import { ArrowRight, Star, Play } from 'lucide-react';

export default function CTA() {
  const testimonials = [
    {
      quote: "The best writing platform I've ever used. Clean, fast, and intuitive.",
      author: "Sarah Chen",
      role: "Bestselling Author"
    },
    {
      quote: "Finally, a place where my stories can truly shine and reach the right audience.",
      author: "Marcus Rodriguez", 
      role: "Freelance Writer"
    },
    {
      quote: "The community here is incredible. I've learned so much from fellow writers.",
      author: "Emily Taylor",
      role: "Content Creator"
    }
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700" />
      
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)`
        }}></div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-white/5 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Glass Card Container */}
        <div className="backdrop-blur-md bg-white/10 rounded-3xl p-8 sm:p-12 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300">
          {/* Star Rating */}
          <div className="flex justify-center mb-6">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className="w-6 h-6 text-yellow-400 fill-current drop-shadow-sm animate-pulse" 
                  style={{animationDelay: `${i * 0.1}s`}}
                />
              ))}
            </div>
          </div>
          
          {/* Main Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
            Ready to share your
            <span className="block text-transparent bg-gradient-to-r from-yellow-200 via-yellow-300 to-white bg-clip-text animate-pulse">
              next great story?
            </span>
          </h2>
          
          {/* Description */}
          <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of writers who have already discovered the power of our platform. 
            Start writing today and connect with readers who can't wait to discover your voice.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <button className="group bg-white text-purple-600 hover:bg-white/90 hover:shadow-xl font-semibold px-8 py-4 rounded-xl border-0 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/30">
              <span className="flex items-center">
                Start Writing for Free
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
            
            <button className="group border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 font-semibold px-8 py-4 rounded-xl backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-white/30">
              <span className="flex items-center">
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                Watch Demo
              </span>
            </button>
          </div>

          {/* Footer Text */}
          <div className="text-white/60 text-sm font-medium">
            No credit card required • Free forever • Premium features available
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mt-16 grid sm:grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="backdrop-blur-md bg-white/5 hover:bg-white/10 rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl group"
            >
              <div className="flex justify-center mb-3">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current opacity-80" />
                  ))}
                </div>
              </div>
              
              <p className="text-white/90 mb-4 italic text-sm sm:text-base leading-relaxed group-hover:text-white transition-colors duration-300">
                "{testimonial.quote}"
              </p>
              
              <div className="text-white/70 text-sm">
                <div className="font-semibold text-white/90">{testimonial.author}</div>
                <div className="text-white/50 mt-1">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-8 opacity-60">
          <div className="text-white/60 text-sm font-medium">Trusted by 50,000+ writers</div>
          <div className="w-1 h-1 bg-white/40 rounded-full"></div>
          <div className="text-white/60 text-sm font-medium">4.9/5 average rating</div>
          <div className="w-1 h-1 bg-white/40 rounded-full"></div>
          <div className="text-white/60 text-sm font-medium">99.9% uptime</div>
        </div>
      </div>
    </section>
  );
}