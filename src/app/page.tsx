'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Rocket,
  Zap,
  Database,
  Code,
  Shield,
  TrendingUp,
  CheckCircle,
  XCircle,
  Terminal,
  Play,
  Star,
  Download,
  Github,
  Copy
} from 'lucide-react';

// Import marketing components
import { SocialProofBanner, LiveActivityFeed, TrustBadges } from '@/components/SocialProof';
import { ROICalculator } from '@/components/ROICalculator';
import { NewsletterSignup } from '@/components/Newsletter';
import { VideoDemo, VideoTestimonials } from '@/components/VideoDemo';
import { InteractiveComparison, PerformanceComparison, MigrationPath } from '@/components/Comparison';
import { TimeSensitiveBanner, PopularityIndicator, SocialProofAlert, EarlyAdopterBadge } from '@/components/Urgency';
import { trackCTAClick, trackCodeCopy } from '@/lib/marketing';

export default function Home() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('analyze');

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    trackCodeCopy(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const features = [
    {
      icon: Database,
      title: "Schema Discovery",
      description: "Automatically introspect and understand your existing database"
    },
    {
      icon: Code,
      title: "Type Generation", 
      description: "Create TypeScript types from your schema without manual definitions"
    },
    {
      icon: Zap,
      title: "Repository Creation",
      description: "Generate optimized CRUD repositories with intelligent methods"
    },
    {
      icon: TrendingUp,
      title: "Performance Optimization",
      description: "Continuously optimize your database based on usage patterns"
    }
  ];

  const testimonials = [
    {
      quote: "Finally, an ORM that doesn't make me feel dumb.",
      author: "Every Normie Ever"
    },
    {
      quote: "It's not an ORM, it's better.",
      author: "The Truth"
    },
    {
      quote: "Automation so good, it should be illegal.",
      author: "Satisfied Developer"
    },
    {
      quote: "I pointed it at my database and it just... worked?",
      author: "Confused (Happy) Developer"
    }
  ];

  const performanceMetrics = [
    { metric: "95%", label: "Reduction in setup time" },
    { metric: "100%", label: "Type coverage with zero manual definitions" },
    { metric: "20-50%", label: "Query performance improvement" },
    { metric: "5-10x", label: "Index efficiency improvement" },
    { metric: "80%", label: "Reduction in boilerplate code" },
    { metric: "99%", label: "Reduction in 'WTF is this?' moments" }
  ];

  const faqs = [
    {
      question: "Is NOORMME really pronounced &apos;normie&apos;?",
      answer: "Yes! It&apos;s NO-ORM-ME → NOORMME → normie. We&apos;re bringing database automation back to normal people."
    },
    {
      question: "What does NO-ORM actually mean?",
      answer: "It means you don&apos;t need a traditional ORM with all its complexity. NOORMME gives you automation without the abstraction overload. It&apos;s not &apos;just another ORM&apos; - it&apos;s the anti-ORM."
    },
    {
      question: "Can I use this in production?",
      answer: "Yes! NOORMME is built on Kysely, which is battle-tested and production-ready. The automation layer just makes your life easier."
    },
    {
      question: "What if I already have a database?",
      answer: "Perfect! That's NOORMME's specialty. Point it at your existing SQLite database and it automatically discovers everything. No migration to a new ORM needed."
    }
  ];

  const cliCommands = {
    analyze: `# Full analysis with recommendations
npx noormme analyze --database ./app.sqlite --report

# Analyze query patterns only
npx noormme analyze --patterns

# Focus on slow queries
npx noormme analyze --slow-queries

# Get index recommendations
npx noormme analyze --indexes`,
    
    optimize: `# Full optimization (PRAGMA + indexes + analysis)
npx noormme optimize --database ./app.sqlite

# Dry run to preview changes
npx noormme optimize --dry-run

# Apply PRAGMA optimizations only
npx noormme optimize --pragma

# Apply index recommendations
npx noormme optimize --indexes`,
    
    migrate: `# Generate a new migration
npx noormme migrate --generate "add_user_profile_table"

# Apply all pending migrations
npx noormme migrate --latest

# Rollback last migration
npx noormme migrate --rollback

# Check migration status
npx noormme migrate --status`,
    
    watch: `# Start monitoring with auto-optimization
npx noormme watch --database ./app.sqlite --auto-optimize --auto-index

# Monitor with custom interval
npx noormme watch --interval 10000

# Enable desktop notifications
npx noormme watch --notify`
  };

  return (
    <div className="min-h-screen">
      {/* Social Proof Banner */}
      <SocialProofBanner />

      {/* Navigation */}
      <nav className="fixed top-8 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-orange-500 rounded-lg flex items-center justify-center">
                <Database className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">NOORMME</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900">Features</a>
              <a href="#cli" className="text-gray-600 hover:text-gray-900">CLI</a>
              <a href="#docs" className="text-gray-600 hover:text-gray-900">Docs</a>
              <a href="#faq" className="text-gray-600 hover:text-gray-900">FAQ</a>
            </div>
            <div className="flex items-center space-x-4">
              <a 
                href="https://github.com/cardsorting/noormme" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </a>
              <button className="btn-primary">
                <Download className="w-4 h-4 mr-2" />
                Install
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6">
                <Rocket className="w-4 h-4 mr-2" />
                The NO-ORM for Normies
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6">
                <span className="gradient-text">SQLite automation</span>
                <br />
                so simple, even normies can use it
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Because who needs an ORM when you can have <strong>NO-ORM</strong>? 
                Built on Kysely&apos;s type-safe foundation, NOORMME is database automation for the rest of us.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <button
                onClick={() => trackCTAClick('hero_get_started')}
                className="btn-primary text-lg px-8 py-4 glow"
              >
                <Play className="w-5 h-5 mr-2" />
                Get Started in 30 Seconds
              </button>
              <button
                onClick={() => trackCTAClick('hero_cli_demo')}
                className="btn-outline text-lg px-8 py-4"
              >
                <Terminal className="w-5 h-5 mr-2" />
                Try CLI Demo
              </button>
            </motion.div>

            {/* Popularity Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex justify-center mb-8"
            >
              <PopularityIndicator />
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4 mb-8"
            >
              <div className="flex items-center px-4 py-2 bg-white rounded-lg shadow-sm border">
                <Star className="w-4 h-4 text-yellow-500 mr-2" />
                <span className="text-sm font-medium">npm version</span>
              </div>
              <div className="flex items-center px-4 py-2 bg-white rounded-lg shadow-sm border">
                <Shield className="w-4 h-4 text-green-500 mr-2" />
                <span className="text-sm font-medium">MIT License</span>
              </div>
              <div className="flex items-center px-4 py-2 bg-white rounded-lg shadow-sm border">
                <Code className="w-4 h-4 text-blue-500 mr-2" />
                <span className="text-sm font-medium">TypeScript 5.9</span>
              </div>
              <div className="flex items-center px-4 py-2 bg-white rounded-lg shadow-sm border">
                <Database className="w-4 h-4 text-purple-500 mr-2" />
                <span className="text-sm font-medium">Node.js ≥20</span>
              </div>
            </motion.div>

            {/* Early Adopter Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex justify-center mb-16"
            >
              <EarlyAdopterBadge />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              🎭 The NO-ORM Philosophy
            </h2>
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="text-left">
                    <h3 className="text-xl font-semibold text-red-600 mb-4">
                      Traditional ORMs say:
                    </h3>
                    <p className="text-gray-600 italic">
                      &ldquo;Learn our abstractions, fight our quirks, debug our magic.&rdquo;
                    </p>
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-semibold text-green-600 mb-4">
                      NOORMME says:
                    </h3>
                    <p className="text-gray-600 font-medium">
                      &ldquo;Your database already exists. Let&apos;s just use it.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "NO manual entity definitions",
              "NO hand-written types", 
              "NO complex configuration",
              "NO performance mysteries",
              "NO learning curve",
              "Just automation. Just simplicity. Just NOORMME."
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center p-4 bg-white rounded-lg shadow-sm"
              >
                <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-gray-700">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section id="features" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              🚀 Why NO-ORM?
            </h2>
            <p className="text-xl text-gray-600">
              Because ORMs are over-engineered. SQLite is already perfect - it just needs a little automation.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">Feature</th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-red-600">Traditional ORMs</th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-green-600">NOORMME (The NO-ORM)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { feature: "Entity Definitions", traditional: "Manual entity definitions", noormme: "Auto-discovered from existing database" },
                    { feature: "TypeScript Types", traditional: "Hand-written TypeScript types", noormme: "Auto-generated from schema introspection" },
                    { feature: "Repository Creation", traditional: "Manual repository creation", noormme: "Auto-generated with intelligent methods" },
                    { feature: "Performance Tuning", traditional: "Manual performance tuning", noormme: "Continuous auto-optimization" },
                    { feature: "Index Management", traditional: "Manual index management", noormme: "Intelligent index recommendations" },
                    { feature: "Migration Scripts", traditional: "Complex migration scripts", noormme: "Automated migration strategies" },
                    { feature: "Learning Curve", traditional: "Steep learning curve", noormme: "Zero configuration, instant productivity" },
                    { feature: "Developer Experience", traditional: "Make you feel dumb", noormme: "Make you feel like a normie (in a good way)" }
                  ].map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.feature}</td>
                      <td className="px-6 py-4 text-sm text-red-600 text-center">
                        <div className="flex items-center justify-center">
                          <XCircle className="w-4 h-4 mr-2" />
                          {row.traditional}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-green-600 text-center">
                        <div className="flex items-center justify-center">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          {row.noormme}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              🎯 Core Automation Features
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow"
              >
                <feature.icon className="w-12 h-12 text-blue-500 mb-4" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Example */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              ⚡ Get Started in 30 Seconds
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6">1. Install</h3>
              <div className="relative">
                <div className="code-block">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Terminal</span>
                    <button 
                      onClick={() => copyToClipboard('npm install noormme', 'install')}
                      className="text-gray-400 hover:text-white"
                    >
                      {copiedCode === 'install' ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <code>npm install noormme</code>
                </div>
              </div>

              <h3 className="text-2xl font-semibold mb-6 mt-8">2. Connect to Your Database</h3>
              <div className="relative">
                <div className="code-block">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">TypeScript</span>
                    <button 
                      onClick={() => copyToClipboard(`import { NOORMME } from 'noormme'

const db = new NOORMME({
  dialect: 'sqlite',
  connection: {
    database: './your-existing-database.sqlite'
  }
})

await db.initialize()`, 'connect')}
                      className="text-gray-400 hover:text-white"
                    >
                      {copiedCode === 'connect' ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <pre>{`import { NOORMME } from 'noormme'

const db = new NOORMME({
  dialect: 'sqlite',
  connection: {
    database: './your-existing-database.sqlite'
  }
})

await db.initialize()`}</pre>
                </div>
              </div>

              <h3 className="text-2xl font-semibold mb-6 mt-8">3. Start Using Auto-Generated Repositories</h3>
              <div className="relative">
                <div className="code-block">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">TypeScript</span>
                    <button 
                      onClick={() => copyToClipboard(`// NOORMME automatically discovers your 'users' table
const userRepo = db.getRepository('users')

// All methods are auto-generated with full TypeScript support
const users = await userRepo.findAll()
const user = await userRepo.findByEmail('john@example.com')
const activeUsers = await userRepo.findManyByStatus('active')

// Full CRUD operations with type safety
const newUser = await userRepo.create({
  name: 'Jane Doe',
  email: 'jane@example.com'
})`, 'usage')}
                      className="text-gray-400 hover:text-white"
                    >
                      {copiedCode === 'usage' ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <pre>{`// NOORMME automatically discovers your 'users' table
const userRepo = db.getRepository('users')

// All methods are auto-generated with full TypeScript support
const users = await userRepo.findAll()
const user = await userRepo.findByEmail('john@example.com')
const activeUsers = await userRepo.findManyByStatus('active')

// Full CRUD operations with type safety
const newUser = await userRepo.create({
  name: 'Jane Doe',
  email: 'jane@example.com'
})`}</pre>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6 text-center">That&apos;s it! NOORMME automatically:</h3>
              <div className="space-y-4">
                {[
                  "✅ Discovers all tables, columns, and relationships",
                  "✅ Generates TypeScript interfaces for complete type safety", 
                  "✅ Creates repository classes with intelligent CRUD methods",
                  "✅ Optimizes SQLite performance with pragma settings",
                  "✅ Recommends indexes based on your query patterns",
                  "✅ Validates and fixes foreign key constraints"
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center text-gray-700"
                  >
                    <span className="text-sm">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLI Commands Section */}
      <section id="cli" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              🎮 CLI Commands - Automation at Your Fingertips
            </h2>
            <p className="text-xl text-gray-600">
              NOORMME includes a powerful CLI for database automation. Because real normies use the command line.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {Object.keys(cliCommands).map((command) => (
                  <button
                    key={command}
                    onClick={() => setActiveTab(command)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === command
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {command.charAt(0).toUpperCase() + command.slice(1)}
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative">
                    <div className="code-block">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-400">CLI Commands</span>
                        <button 
                          onClick={() => copyToClipboard(cliCommands[activeTab as keyof typeof cliCommands], activeTab)}
                          className="text-gray-400 hover:text-white"
                        >
                          {copiedCode === activeTab ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                      <pre>{cliCommands[activeTab as keyof typeof cliCommands]}</pre>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              📊 Performance Impact
            </h2>
            <p className="text-xl text-gray-600">
              NOORMME&apos;s automation delivers measurable performance improvements (because normies care about results, not theory):
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {performanceMetrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm text-center"
              >
                <div className="text-4xl font-bold text-blue-600 mb-2">{metric.metric}</div>
                <div className="text-gray-600">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              🛡️ Built on Trust & Quality
            </h2>
          </div>
          <TrustBadges />
        </div>
      </section>

      {/* Interactive Comparison Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveComparison />
        </div>
      </section>

      {/* Performance Comparison */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PerformanceComparison />
        </div>
      </section>

      {/* Video Demo Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              🎥 See NOORMME in Action
            </h2>
            <p className="text-xl text-gray-600">
              Watch how easy it is to automate your SQLite database in under 2 minutes
            </p>
          </div>
          <VideoDemo />
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ROICalculator />
        </div>
      </section>

      {/* Migration Path */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MigrationPath />
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              🎬 Hear from Real Users
            </h2>
            <p className="text-xl text-gray-600">
              Developers share their success stories with NOORMME
            </p>
          </div>
          <VideoTestimonials />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              💬 The NO-ORM Normie Taglines
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm"
              >
              <div className="text-lg text-gray-700 mb-4 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </div>
                <div className="text-sm font-medium text-gray-500">
                  — {testimonial.author}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              🤓 FAQ for Normies
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Activity & Social Proof Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <SocialProofAlert />
              <div className="mt-6">
                <TimeSensitiveBanner />
              </div>
            </div>
            <div>
              <LiveActivityFeed />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <NewsletterSignup />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            🎉 Start Automating Today
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Ready to join the normie revolution? Install NOORMME and watch your database work for you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4 rounded-lg font-semibold transition-colors">
              <Download className="w-5 h-5 mr-2 inline" />
              npm install noormme
            </button>
            <a 
              href="https://github.com/cardsorting/noormme" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gray-800 hover:bg-gray-900 text-white text-lg px-8 py-4 rounded-lg font-semibold transition-colors inline-flex items-center"
            >
              <Github className="w-5 h-5 mr-2" />
              View on GitHub
            </a>
          </div>

          <p className="text-lg opacity-75">
            Because database automation should be normal, not rocket science. 🚀
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-orange-500 rounded-lg flex items-center justify-center">
                  <Database className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">NOORMME</span>
              </div>
              <p className="text-gray-400">
                The NO-ORM for normies. Making SQLite automation normal.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Documentation</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Getting Started</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-white transition-colors">CLI Commands</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Examples</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Community</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="https://github.com/cardsorting/noormme" className="hover:text-white transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Discussions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Issues</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contributing</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">MIT License</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 NOORMME. Built with ❤️ for normies everywhere.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}