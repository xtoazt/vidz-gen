import Link from 'next/link';

export default function Hero() {
  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-light text-black mb-8 leading-tight">
            ai video scripts
            <br />
            <span className="text-gray-600">in seconds</span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto font-light">
            Transform any idea into viral content for TikTok, YouTube Shorts, and Instagram Reels
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Link
              href="/generate"
              className="bg-black hover:bg-gray-800 text-white px-8 py-4 rounded-md font-medium text-lg transition-all duration-200"
            >
              start generating
            </Link>
            <Link
              href="#features"
              className="border border-gray-300 hover:border-black text-black px-8 py-4 rounded-md font-medium text-lg transition-all duration-200"
            >
              see features
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-16">
            <div>
              <div className="text-3xl font-light text-black mb-2">-99%</div>
              <div className="text-gray-600 font-light">time saved</div>
            </div>
            <div>
              <div className="text-3xl font-light text-black mb-2">+40%</div>
              <div className="text-gray-600 font-light">engagement</div>
            </div>
            <div>
              <div className="text-3xl font-light text-black mb-2">3x</div>
              <div className="text-gray-600 font-light">more viral</div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-12 max-w-4xl mx-auto">
            <div className="aspect-video bg-gray-100 rounded-md flex items-center justify-center mb-6">
              <div className="text-gray-400 font-light">video preview</div>
            </div>
            <p className="text-gray-600 font-light">
              see how creators generate millions of views with ai
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}