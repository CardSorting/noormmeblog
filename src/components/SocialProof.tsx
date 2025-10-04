'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Star, Building2 } from 'lucide-react';
import { fetchSocialProof, type SocialProofData } from '@/lib/marketing';
import { formatNumber } from '@/lib/utils';

export function SocialProofBanner() {
  const [data, setData] = useState<SocialProofData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSocialProof()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="bg-gradient-to-r from-blue-600 to-orange-500 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center space-x-8">
            <div className="h-6 w-32 bg-white/20 rounded animate-pulse" />
            <div className="h-6 w-32 bg-white/20 rounded animate-pulse" />
            <div className="h-6 w-32 bg-white/20 rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const stats = [
    { icon: TrendingUp, label: 'Monthly Downloads', value: formatNumber(data.npmDownloads) },
    { icon: Star, label: 'GitHub Stars', value: formatNumber(data.githubStars) },
    { icon: Users, label: 'Active Developers', value: formatNumber(data.activeUsers) },
    { icon: Building2, label: 'Companies Using', value: `${data.companiesUsing}+` },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-blue-600 to-orange-500 text-white py-3 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-2"
            >
              <stat.icon className="w-4 h-4" />
              <span className="text-sm font-medium">
                <span className="font-bold">{stat.value}</span> {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function LiveActivityFeed() {
  const [activities] = useState([
    { user: 'dev_sarah', action: 'installed NOORMME', time: '2 min ago', location: 'San Francisco' },
    { user: 'john_codes', action: 'optimized their database', time: '5 min ago', location: 'New York' },
    { user: 'alex_dev', action: 'generated types', time: '8 min ago', location: 'London' },
    { user: 'maria_tech', action: 'starred the repo', time: '12 min ago', location: 'Berlin' },
  ]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Live Activity</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm text-gray-500">Live</span>
        </div>
      </div>
      <div className="space-y-3">
        {activities.map((activity, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            className="flex items-start space-x-3 text-sm"
          >
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
              {activity.user[0].toUpperCase()}
            </div>
            <div className="flex-1">
              <p className="text-gray-900">
                <span className="font-semibold">{activity.user}</span>{' '}
                <span className="text-gray-600">{activity.action}</span>
              </p>
              <p className="text-gray-400 text-xs">
                {activity.time} • {activity.location}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function TrustBadges() {
  const badges = [
    { label: '100% Open Source', icon: '🔓' },
    { label: 'MIT Licensed', icon: '⚖️' },
    { label: 'Type Safe', icon: '🛡️' },
    { label: 'Battle Tested', icon: '⚔️' },
    { label: 'Zero Config', icon: '⚡' },
    { label: 'Production Ready', icon: '🚀' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {badges.map((badge, index) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm text-center"
        >
          <div className="text-3xl mb-2">{badge.icon}</div>
          <div className="text-sm font-medium text-gray-700">{badge.label}</div>
        </motion.div>
      ))}
    </div>
  );
}
