import Link from 'next/link';
import { Play, Zap, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-indigo-50 to-purple-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Turn your ideas into
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              {" "}captivating videos
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Create viral TikToks, YouTube Shorts, and Instagram Reels with AI. 
            No technical skills required.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/generate"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" />
              Start Creating
            </Link>
            <Link
              href="#features"
              className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              Learn More
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-center mb-16">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-yellow-500" />
              <span className="text-lg font-semibold text-gray-700">-99% Time Saved on Editing</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-green-500" />
              <span className="text-lg font-semibold text-gray-700">+40% Engagement</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-purple-500" />
              <span className="text-lg font-semibold text-gray-700">3x More Viral Content</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
            <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center mb-4">
              <Play className="w-16 h-16 text-gray-400" />
            </div>
            <p className="text-gray-600">
              Watch how creators are generating millions of views with AI-powered videos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}