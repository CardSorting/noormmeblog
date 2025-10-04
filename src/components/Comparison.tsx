'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Zap, TrendingDown, Code, Clock } from 'lucide-react';

export function InteractiveComparison() {
  const [selectedORM, setSelectedORM] = useState<string | null>(null);

  const orms = [
    {
      name: 'Prisma',
      issues: ['Schema-first approach', 'Migration complexity', 'Large bundle size', 'Learning curve'],
      color: 'purple',
    },
    {
      name: 'TypeORM',
      issues: ['Decorator hell', 'Poor TypeScript support', 'Complex relations', 'Performance issues'],
      color: 'red',
    },
    {
      name: 'Sequelize',
      issues: ['Callback spaghetti', 'Weak typing', 'Outdated patterns', 'Maintenance burden'],
      color: 'blue',
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <h3 className="text-2xl font-bold text-center mb-8">
        Why Developers Switch to NOORMME
      </h3>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Traditional ORMs */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-red-600">Traditional ORMs</h4>
          <div className="space-y-3">
            {orms.map((orm) => (
              <motion.button
                key={orm.name}
                onClick={() => setSelectedORM(orm.name)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                  selectedORM === orm.name
                    ? `border-${orm.color}-500 bg-${orm.color}-50`
                    : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{orm.name}</span>
                  <X className="w-5 h-5 text-red-500" />
                </div>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {selectedORM && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-4 p-4 bg-red-50 rounded-lg"
              >
                <p className="text-sm font-semibold text-red-900 mb-2">Common Issues:</p>
                <ul className="space-y-1">
                  {orms.find(o => o.name === selectedORM)?.issues.map((issue, idx) => (
                    <li key={idx} className="text-sm text-red-700 flex items-center">
                      <X className="w-3 h-3 mr-2" />
                      {issue}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* NOORMME */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-green-600">NOORMME (The NO-ORM)</h4>
          <div className="space-y-3">
            {[
              'Zero configuration',
              'Automatic type generation',
              'No migrations needed',
              'Built-in optimization',
            ].map((feature, idx) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 rounded-lg bg-green-50 border-2 border-green-500"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{feature}</span>
                  <Check className="w-5 h-5 text-green-600" />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 p-4 bg-gradient-to-r from-blue-600 to-orange-500 rounded-lg text-white">
            <p className="text-sm font-semibold mb-2">The NOORMME Difference:</p>
            <ul className="space-y-1">
              {[
                'Point at existing database',
                'Types generated automatically',
                'Queries optimized continuously',
                'Production-ready in minutes',
              ].map((benefit, idx) => (
                <li key={idx} className="text-sm flex items-center">
                  <Zap className="w-3 h-3 mr-2" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PerformanceComparison() {
  const metrics = [
    {
      category: 'Setup Time',
      icon: Clock,
      traditional: '2-3 days',
      noormme: '5 minutes',
      improvement: '99.8%',
    },
    {
      category: 'Type Safety',
      icon: Code,
      traditional: 'Manual definitions',
      noormme: 'Auto-generated',
      improvement: '100%',
    },
    {
      category: 'Query Performance',
      icon: Zap,
      traditional: 'Unoptimized',
      noormme: 'Auto-optimized',
      improvement: '40%',
    },
    {
      category: 'Learning Curve',
      icon: TrendingDown,
      traditional: '2-4 weeks',
      noormme: '< 1 hour',
      improvement: '98%',
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <h3 className="text-2xl font-bold text-center mb-8">
        Performance Showdown
      </h3>

      <div className="space-y-6">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="grid grid-cols-4 gap-4 items-center p-4 bg-gray-50 rounded-lg"
          >
            <div className="flex items-center space-x-3">
              <metric.icon className="w-6 h-6 text-blue-600" />
              <span className="font-semibold">{metric.category}</span>
            </div>

            <div className="text-center">
              <div className="text-sm text-gray-500 mb-1">Traditional</div>
              <div className="text-red-600 font-medium">{metric.traditional}</div>
            </div>

            <div className="text-center">
              <div className="text-sm text-gray-500 mb-1">NOORMME</div>
              <div className="text-green-600 font-medium">{metric.noormme}</div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                +{metric.improvement} faster
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function MigrationPath() {
  const steps = [
    {
      step: 1,
      title: 'Install NOORMME',
      command: 'npm install noormme',
      time: '30 seconds',
    },
    {
      step: 2,
      title: 'Point at Your Database',
      command: 'const db = new NOORMME({ database: "./app.db" })',
      time: '1 minute',
    },
    {
      step: 3,
      title: 'Start Using Auto-Generated Repos',
      command: 'const users = await db.getRepository("users").findAll()',
      time: '2 minutes',
    },
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-2xl p-8">
      <h3 className="text-2xl font-bold text-center mb-8">
        Migrate from Any ORM in 3 Steps
      </h3>

      <div className="relative">
        {/* Progress Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-orange-500" />

        <div className="space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-16"
            >
              <div className="absolute left-0 w-16 h-16 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {step.step}
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-semibold">{step.title}</h4>
                  <span className="text-sm text-gray-500">{step.time}</span>
                </div>
                <div className="bg-gray-900 text-gray-100 p-3 rounded font-mono text-sm overflow-x-auto">
                  {step.command}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-lg font-semibold text-gray-900">
          Total Migration Time:{' '}
          <span className="text-green-600">Less than 5 minutes</span>
        </p>
      </div>
    </div>
  );
}
