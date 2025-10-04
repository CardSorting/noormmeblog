import Link from 'next/link';
import { Database, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Database className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-6xl font-bold text-gray-900 mb-2">404</h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Page Not Found</h2>
          <p className="text-gray-600 mb-8">
            Looks like this page got lost in the database. Don&apos;t worry, even normies get lost sometimes!
          </p>
        </div>
        
        <div className="space-y-4">
          <Link 
            href="/"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Home className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          
          <div className="text-sm text-gray-500">
            <p>Or try one of these popular pages:</p>
            <div className="mt-2 space-x-4">
              <Link href="/#features" className="text-blue-600 hover:underline">Features</Link>
              <Link href="/#cli" className="text-blue-600 hover:underline">CLI</Link>
              <Link href="/#faq" className="text-blue-600 hover:underline">FAQ</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
