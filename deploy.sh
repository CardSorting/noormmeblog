#!/bin/bash

# NOORMME Marketing Site Deployment Script
echo "🚀 Deploying NOORMME Marketing Site..."

# Build the project
echo "📦 Building the project..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "🎉 Ready for deployment!"
    echo ""
    echo "Deployment options:"
    echo "1. Vercel: vercel --prod"
    echo "2. Netlify: netlify deploy --prod --dir=out"
    echo "3. Static hosting: Upload the 'out' folder"
    echo ""
    echo "🌐 Your marketing site is ready to convert normies!"
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi
