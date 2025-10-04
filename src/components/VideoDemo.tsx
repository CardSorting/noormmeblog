'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, X, Volume2, VolumeX } from 'lucide-react';
import { trackVideoPlay } from '@/lib/marketing';

interface VideoDemoProps {
  videoId?: string;
  title?: string;
  description?: string;
}

export function VideoDemo({
  videoId = 'demo-video',
  title = 'Watch NOORMME in Action',
  description = 'See how easy it is to set up and use NOORMME in less than 2 minutes',
}: VideoDemoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
    trackVideoPlay(videoId);
  };

  return (
    <div className="relative">
      {/* Video Container */}
      <div className="relative bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
        <div className="aspect-video relative">
          {!isPlaying ? (
            // Thumbnail with Play Button
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-br from-blue-900 to-orange-900 flex items-center justify-center cursor-pointer group"
              onClick={handlePlay}
            >
              <div className="absolute inset-0 bg-black/40" />

              {/* Animated Background Pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-orange-500 animate-pulse" />
              </div>

              {/* Play Button */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative z-10 w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:bg-blue-500 transition-colors"
              >
                <Play className="w-12 h-12 text-blue-600 group-hover:text-white ml-1" fill="currentColor" />
              </motion.div>

              {/* Title Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
                <p className="text-gray-300">{description}</p>
              </div>
            </motion.div>
          ) : (
            // Video Player (placeholder for actual video)
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black"
            >
              {/* In production, this would be replaced with actual video player */}
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"
                  />
                  <p className="text-white">Video would play here</p>
                  <p className="text-gray-400 text-sm mt-2">
                    Replace with YouTube, Vimeo, or custom video player
                  </p>
                </div>
              </div>

              {/* Video Controls */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-white hover:text-blue-400 transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                  </button>
                  <button
                    onClick={() => setIsPlaying(false)}
                    className="text-white hover:text-blue-400 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Video Features */}
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {[
          { icon: '⚡', title: 'Quick Setup', description: 'Install and configure in under 2 minutes' },
          { icon: '🎯', title: 'Real Examples', description: 'See actual database optimization in action' },
          { icon: '🚀', title: 'Production Ready', description: 'Learn best practices from the start' },
        ].map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="text-center"
          >
            <div className="text-4xl mb-2">{feature.icon}</div>
            <h4 className="text-lg font-semibold mb-1">{feature.title}</h4>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function VideoTestimonials() {
  const testimonials = [
    {
      id: 'testimonial-1',
      name: 'Sarah Chen',
      role: 'Senior Developer',
      company: 'TechCorp',
      avatar: '👩‍💻',
      quote: 'NOORMME saved us weeks of development time',
      videoLength: '1:30',
    },
    {
      id: 'testimonial-2',
      name: 'Mike Johnson',
      role: 'CTO',
      company: 'StartupXYZ',
      avatar: '👨‍💼',
      quote: 'Our database performance improved by 40%',
      videoLength: '2:15',
    },
    {
      id: 'testimonial-3',
      name: 'Alex Rodriguez',
      role: 'Full Stack Dev',
      company: 'DevShop',
      avatar: '👨‍💻',
      quote: 'Best tool for SQLite automation, hands down',
      videoLength: '1:45',
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {testimonials.map((testimonial, index) => (
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-xl overflow-hidden shadow-lg group cursor-pointer"
        >
          <div className="aspect-video bg-gradient-to-br from-blue-500 to-orange-500 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl">{testimonial.avatar}</div>
            </div>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="absolute top-4 right-4 bg-black/60 text-white text-xs px-2 py-1 rounded">
              {testimonial.videoLength}
            </div>
          </div>
          <div className="p-4">
            <p className="text-gray-700 italic mb-3">&ldquo;{testimonial.quote}&rdquo;</p>
            <div>
              <div className="font-semibold text-gray-900">{testimonial.name}</div>
              <div className="text-sm text-gray-500">
                {testimonial.role} at {testimonial.company}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
