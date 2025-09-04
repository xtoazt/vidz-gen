import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AffiliatePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-8">
          <ArrowLeft className="w-4 h-4" />
          back
        </Link>
        
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-light text-black mb-6">
            affiliate program
          </h1>
          <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
            earn money by referring creators to vidalgo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="text-center p-8 border border-gray-200 rounded-lg">
            <div className="text-3xl font-light text-black mb-2">30%</div>
            <div className="text-lg font-medium text-black mb-2">commission</div>
            <p className="text-gray-600 font-light">recurring commission on all referrals</p>
          </div>

          <div className="text-center p-8 border border-gray-200 rounded-lg">
            <div className="text-3xl font-light text-black mb-2">∞</div>
            <div className="text-lg font-medium text-black mb-2">tracking</div>
            <p className="text-gray-600 font-light">real-time analytics and performance</p>
          </div>

          <div className="text-center p-8 border border-gray-200 rounded-lg">
            <div className="text-3xl font-light text-black mb-2">24h</div>
            <div className="text-lg font-medium text-black mb-2">approval</div>
            <p className="text-gray-600 font-light">quick application review process</p>
          </div>
        </div>

        <div className="bg-black rounded-lg p-12 text-center mb-20">
          <h2 className="text-3xl font-light text-white mb-4">ready to start earning?</h2>
          <p className="text-xl text-gray-300 font-light mb-8">
            join creators already earning with vidalgo
          </p>
          <button className="bg-white text-black hover:bg-gray-100 px-8 py-3 rounded-md font-medium text-lg transition-all duration-200">
            apply now
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-light text-black mb-8">how it works</h3>
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-black font-medium text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-medium text-black mb-2">apply & get approved</h4>
                  <p className="text-gray-600 font-light">submit application, get approved within 24 hours</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-black font-medium text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-medium text-black mb-2">share your link</h4>
                  <p className="text-gray-600 font-light">use your unique referral link to promote</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-black font-medium text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-medium text-black mb-2">earn commission</h4>
                  <p className="text-gray-600 font-light">get paid 30% for every signup</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-light text-black mb-8">why promote vidalgo</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-1 h-1 bg-black rounded-full"></div>
                <span className="text-gray-700 font-light">high conversion rates</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1 h-1 bg-black rounded-full"></div>
                <span className="text-gray-700 font-light">growing market demand</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1 h-1 bg-black rounded-full"></div>
                <span className="text-gray-700 font-light">proven product-market fit</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1 h-1 bg-black rounded-full"></div>
                <span className="text-gray-700 font-light">regular product updates</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1 h-1 bg-black rounded-full"></div>
                <span className="text-gray-700 font-light">dedicated affiliate support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}