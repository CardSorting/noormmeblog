'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Check, Sparkles, AlertCircle } from 'lucide-react';
import { trackNewsletterSignup } from '@/lib/marketing';

export function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes('@')) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }

    setStatus('loading');

    try {
      // In production, this would hit your actual newsletter API
      await new Promise(resolve => setTimeout(resolve, 1000));

      trackNewsletterSignup(email);

      setStatus('success');
      setMessage('Welcome aboard! Check your inbox for confirmation.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-600 to-orange-500 rounded-2xl p-8 text-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
            <Sparkles className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold mb-2">Join the NOORMME Revolution</h3>
          <p className="text-blue-100">
            Get tips, tutorials, and updates delivered to your inbox. No spam, just pure normie goodness.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full pl-12 pr-4 py-4 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                disabled={status === 'loading' || status === 'success'}
              />
            </div>
            <button
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? 'Subscribing...' : status === 'success' ? 'Subscribed!' : 'Subscribe'}
            </button>
          </div>

          <AnimatePresence mode="wait">
            {message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`flex items-center space-x-2 p-4 rounded-lg ${
                  status === 'success' ? 'bg-green-500/20' : 'bg-red-500/20'
                }`}
              >
                {status === 'success' ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <AlertCircle className="w-5 h-5" />
                )}
                <span className="text-sm">{message}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-blue-100">
          <div className="flex items-center space-x-2">
            <Check className="w-4 h-4" />
            <span>Weekly tips & tricks</span>
          </div>
          <div className="flex items-center space-x-2">
            <Check className="w-4 h-4" />
            <span>New feature announcements</span>
          </div>
          <div className="flex items-center space-x-2">
            <Check className="w-4 h-4" />
            <span>Unsubscribe anytime</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NewsletterPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useState(() => {
    // Show popup after 30 seconds if not dismissed
    const timer = setTimeout(() => {
      if (!isDismissed && typeof window !== 'undefined') {
        const dismissed = localStorage.getItem('newsletter_popup_dismissed');
        if (!dismissed) {
          setIsVisible(true);
        }
      }
    }, 30000);

    return () => clearTimeout(timer);
  });

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('newsletter_popup_dismissed', 'true');
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleDismiss}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-lg mx-4"
          >
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <button
                onClick={handleDismiss}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
              <NewsletterSignup />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
