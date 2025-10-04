export const SITE_CONFIG = {
  name: "NOORMME",
  description: "The NO-ORM for Normies",
  tagline: "SQLite automation so simple, even normies can use it",
  url: "https://noormme.dev",
  github: "https://github.com/cardsorting/noormme",
  npm: "https://www.npmjs.com/package/noormme",
} as const;

export const NAVIGATION = [
  { name: "Features", href: "#features" },
  { name: "CLI", href: "#cli" },
  { name: "Docs", href: "#docs" },
  { name: "FAQ", href: "#faq" },
] as const;

export const BADGES = [
  { label: "npm version", icon: "Star" },
  { label: "MIT License", icon: "Shield" },
  { label: "TypeScript 5.9", icon: "Code" },
  { label: "Node.js ≥20", icon: "Database" },
] as const;

export const FEATURES = [
  {
    icon: "Database",
    title: "Schema Discovery",
    description: "Automatically introspect and understand your existing database"
  },
  {
    icon: "Code",
    title: "Type Generation", 
    description: "Create TypeScript types from your schema without manual definitions"
  },
  {
    icon: "Zap",
    title: "Repository Creation",
    description: "Generate optimized CRUD repositories with intelligent methods"
  },
  {
    icon: "TrendingUp",
    title: "Performance Optimization",
    description: "Continuously optimize your database based on usage patterns"
  }
] as const;

export const TESTIMONIALS = [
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
] as const;

export const PERFORMANCE_METRICS = [
  { metric: "95%", label: "Reduction in setup time" },
  { metric: "100%", label: "Type coverage with zero manual definitions" },
  { metric: "20-50%", label: "Query performance improvement" },
  { metric: "5-10x", label: "Index efficiency improvement" },
  { metric: "80%", label: "Reduction in boilerplate code" },
  { metric: "99%", label: "Reduction in 'WTF is this?' moments" }
] as const;

export const FAQS = [
  {
    question: "Is NOORMME really pronounced 'normie'?",
    answer: "Yes! It's NO-ORM-ME → NOORMME → normie. We're bringing database automation back to normal people."
  },
  {
    question: "What does NO-ORM actually mean?",
    answer: "It means you don't need a traditional ORM with all its complexity. NOORMME gives you automation without the abstraction overload. It's not 'just another ORM' - it's the anti-ORM."
  },
  {
    question: "Can I use this in production?",
    answer: "Yes! NOORMME is built on Kysely, which is battle-tested and production-ready. The automation layer just makes your life easier."
  },
  {
    question: "What if I already have a database?",
    answer: "Perfect! That's NOORMME's specialty. Point it at your existing SQLite database and it automatically discovers everything. No migration to a new ORM needed."
  }
] as const;

export const CLI_COMMANDS = {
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
} as const;

export const CODE_EXAMPLES = {
  install: "npm install noormme",
  connect: `import { NOORMME } from 'noormme'

const db = new NOORMME({
  dialect: 'sqlite',
  connection: {
    database: './your-existing-database.sqlite'
  }
})

await db.initialize()`,
  usage: `// NOORMME automatically discovers your 'users' table
const userRepo = db.getRepository('users')

// All methods are auto-generated with full TypeScript support
const users = await userRepo.findAll()
const user = await userRepo.findByEmail('john@example.com')
const activeUsers = await userRepo.findManyByStatus('active')

// Full CRUD operations with type safety
const newUser = await userRepo.create({
  name: 'Jane Doe',
  email: 'jane@example.com'
})`
} as const;
