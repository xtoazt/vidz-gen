import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center py-6">
          <Link href="/" className="text-2xl font-light text-black">
            vidalgo
          </Link>
          <div className="flex items-center space-x-8">
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-gray-600 hover:text-black font-light transition-colors">
                features
              </Link>
              <Link href="/affiliate" className="text-gray-600 hover:text-black font-light transition-colors">
                affiliate
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link
                href="/login"
                className="text-gray-600 hover:text-black font-light transition-colors"
              >
                sign in
              </Link>
              <Link
                href="/generate"
                className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-md font-medium transition-all duration-200"
              >
                generate
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}