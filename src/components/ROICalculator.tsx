'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calculator, DollarSign, Clock, TrendingUp } from 'lucide-react';
import { calculateROI, trackCalculatorUse } from '@/lib/marketing';

export function ROICalculator() {
  const [hourlyRate, setHourlyRate] = useState(100);
  const [hoursPerWeek, setHoursPerWeek] = useState(10);
  const [teamSize, setTeamSize] = useState(5);
  const [result, setResult] = useState(calculateROI(100, 10, 5));

  useEffect(() => {
    const newResult = calculateROI(hourlyRate, hoursPerWeek, teamSize);
    setResult(newResult);
    trackCalculatorUse(newResult.savings);
  }, [hourlyRate, hoursPerWeek, teamSize]);

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full mb-4">
          <Calculator className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Calculate Your Savings</h3>
        <p className="text-gray-600">See how much time and money NOORMME saves your team</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Developer Hourly Rate ($)
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="range"
                min="50"
                max="300"
                step="10"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-right mt-2 text-2xl font-bold text-blue-600">
                ${hourlyRate}/hr
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hours Spent on DB Tasks (per week)
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="range"
                min="1"
                max="40"
                step="1"
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-right mt-2 text-2xl font-bold text-blue-600">
                {hoursPerWeek} hrs/week
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Team Size
            </label>
            <div className="relative">
              <TrendingUp className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="range"
                min="1"
                max="50"
                step="1"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-right mt-2 text-2xl font-bold text-blue-600">
                {teamSize} developers
              </div>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-xl p-6">
          <h4 className="text-lg font-semibold mb-6">Your Savings with NOORMME</h4>

          <div className="space-y-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-lg p-4"
            >
              <div className="text-sm text-gray-600 mb-1">Monthly Savings</div>
              <div className="text-3xl font-bold text-green-600">
                ${(result.savings * 4).toLocaleString()}
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-lg p-4"
            >
              <div className="text-sm text-gray-600 mb-1">Annual Savings</div>
              <div className="text-3xl font-bold text-green-600">
                ${(result.savings * 52).toLocaleString()}
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-lg p-4"
            >
              <div className="text-sm text-gray-600 mb-1">Time Saved Per Week</div>
              <div className="text-3xl font-bold text-blue-600">
                {(result.currentHours - result.noormmeHours).toFixed(1)} hours
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-r from-blue-600 to-orange-500 text-white rounded-lg p-4"
            >
              <div className="text-sm opacity-90 mb-1">Productivity Increase</div>
              <div className="text-3xl font-bold">
                {result.savingsPercent.toFixed(0)}%
              </div>
            </motion.div>
          </div>

          <div className="mt-6 p-4 bg-white rounded-lg border-2 border-green-500">
            <p className="text-sm text-center text-gray-700">
              <span className="font-bold text-green-600">ROI:</span> NOORMME is free & open source!<br />
              <span className="text-xs">Start saving immediately with zero investment</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
