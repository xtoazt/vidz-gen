import { DollarSign, Users, TrendingUp, Gift } from 'lucide-react';

export default function AffiliatePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Join Our Affiliate Program
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Earn money by referring creators to Vidalgo. Get paid for every successful referral.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">30% Commission</h3>
            <p className="text-gray-600">Earn 30% recurring commission on all referred users</p>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Easy Sharing</h3>
            <p className="text-gray-600">Custom referral links and marketing materials provided</p>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
            <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Track Performance</h3>
            <p className="text-gray-600">Real-time analytics and performance tracking</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-white text-center mb-16">
          <Gift className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Ready to Start Earning?</h2>
          <p className="text-xl mb-6 opacity-90">
            Join thousands of affiliates already earning with Vidalgo
          </p>
          <button className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg transition-colors">
            Apply Now
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">How It Works</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-indigo-600 font-semibold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Apply & Get Approved</h4>
                  <p className="text-gray-600">Submit your application and get approved within 24 hours</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-indigo-600 font-semibold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Share Your Link</h4>
                  <p className="text-gray-600">Use your unique referral link to promote Vidalgo</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-indigo-600 font-semibold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Earn Commission</h4>
                  <p className="text-gray-600">Get paid 30% for every user who signs up through your link</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Promote Vidalgo?</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                <span className="text-gray-700">High conversion rates</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                <span className="text-gray-700">Growing market demand</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                <span className="text-gray-700">Proven product-market fit</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                <span className="text-gray-700">Regular product updates</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                <span className="text-gray-700">Dedicated affiliate support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}