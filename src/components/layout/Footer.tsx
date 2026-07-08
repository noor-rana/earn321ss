import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-purple-500/10 bg-dark-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-green-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">E</span>
              </div>
              <span className="text-xl font-bold text-white">
                Earn<span className="text-green-400">PK</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm max-w-md">
              Invest smart. Earn daily. Your premier platform for automated cryptocurrency
              investment with guaranteed daily returns.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">Home</Link></li>
              <li><Link href="#features" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">Features</Link></li>
              <li><Link href="#plans" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">Plans</Link></li>
              <li><Link href="#faq" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><Link href="/login" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">Login</Link></li>
              <li><Link href="/register" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">Register</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} EarnPK. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="text-gray-600 text-sm">Terms</span>
            <span className="text-gray-600 text-sm">Privacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
