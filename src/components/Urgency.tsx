'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Flame, Star, AlertCircle } from 'lucide-react';

export function TimeSensitiveBanner() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 px-6 rounded-lg"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <Flame className="w-6 h-6 animate-pulse" />
          <div>
            <div className="font-bold text-lg">🔥 Limited Time: Free Migration Support</div>
            <div className="text-sm opacity-90">
              Get 1-on-1 migration assistance for early adopters
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex space-x-2">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="text-center">
                <div className="bg-white text-orange-600 font-bold text-2xl px-3 py-2 rounded">
                  {String(value).padStart(2, '0')}
                </div>
                <div className="text-xs mt-1 uppercase">{unit}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function LiveUserActivity() {
  const [recentActions, setRecentActions] = useState([
    { user: 'dev_123', action: 'installed NOORMME', time: new Date() },
    { user: 'sarah_dev', action: 'starred the repo', time: new Date(Date.now() - 120000) },
    { user: 'john_codes', action: 'optimized database', time: new Date(Date.now() - 300000) },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const actions = ['installed NOORMME', 'starred the repo', 'optimized database', 'generated types'];
      const users = ['dev_', 'user_', 'coder_', 'tech_'];

      const newAction = {
        user: users[Math.floor(Math.random() * users.length)] + Math.floor(Math.random() * 1000),
        action: actions[Math.floor(Math.random() * actions.length)],
        time: new Date(),
      };

      setRecentActions((prev) => [newAction, ...prev.slice(0, 4)]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
    return `${Math.floor(seconds / 3600)} hr ago`;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm font-semibold text-gray-700">Live Activity</span>
        </div>
        <Users className="w-4 h-4 text-gray-400" />
      </div>

      <div className="space-y-2">
        {recentActions.map((action) => (
          <motion.div
            key={`${action.user}-${action.time.getTime()}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xs text-gray-600 flex items-center justify-between"
          >
            <span>
              <span className="font-semibold">{action.user}</span>{' '}
              <span className="text-gray-500">{action.action}</span>
            </span>
            <span className="text-gray-400">{getTimeAgo(action.time)}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function PopularityIndicator() {
  const [stats] = useState({
    watching: Math.floor(Math.random() * 50) + 150,
    installedToday: Math.floor(Math.random() * 100) + 450,
    trending: true,
  });

  return (
    <div className="flex flex-wrap gap-3">
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full"
      >
        <TrendingUp className="w-4 h-4" />
        <span className="text-sm font-medium">
          <span className="font-bold">{stats.watching}</span> developers viewing now
        </span>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-full"
      >
        <Star className="w-4 h-4" />
        <span className="text-sm font-medium">
          <span className="font-bold">{stats.installedToday}</span> installed today
        </span>
      </motion.div>

      {stats.trending && (
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="inline-flex items-center space-x-2 bg-orange-50 text-orange-700 px-4 py-2 rounded-full"
        >
          <Flame className="w-4 h-4" />
          <span className="text-sm font-medium">#1 Trending on npm</span>
        </motion.div>
      )}
    </div>
  );
}

export function SocialProofAlert() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="bg-yellow-50 border border-yellow-200 rounded-lg p-4"
    >
      <div className="flex items-start space-x-3">
        <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-yellow-900 mb-1">
            🎉 12,000+ developers have already switched to NOORMME
          </h4>
          <p className="text-sm text-yellow-700">
            Join the fastest-growing SQLite automation community. Get started in under 5 minutes.
          </p>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-yellow-600 hover:text-yellow-800"
        >
          ✕
        </button>
      </div>
    </motion.div>
  );
}

export function LimitedSpotsBanner() {
  const [spotsLeft] = useState(Math.floor(Math.random() * 20) + 5);

  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold mb-2">
            🎓 Free Pro Tips Workshop - Limited Spots
          </h3>
          <p className="text-purple-100">
            Join our next live session on advanced NOORMME optimization techniques
          </p>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold">{spotsLeft}</div>
          <div className="text-sm opacity-90">spots left</div>
        </div>
      </div>
      <button className="mt-4 bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-purple-50 transition-colors">
        Reserve My Spot
      </button>
    </div>
  );
}

export function EarlyAdopterBadge() {
  return (
    <motion.div
      whileHover={{ rotate: [0, -5, 5, -5, 0] }}
      className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-4 py-2 rounded-full shadow-lg"
    >
      <Star className="w-5 h-5" fill="currentColor" />
      <span className="font-bold">Early Adopter Benefit: Lifetime Priority Support</span>
    </motion.div>
  );
}
