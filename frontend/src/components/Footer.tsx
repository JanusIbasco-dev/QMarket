import Link from 'next/link';

const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Markets', href: '/markets' },
  { label: 'News', href: '/news' },
  { label: 'Top Movers', href: '/top-movers' },
  { label: 'Status', href: '/status' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0F] border-t border-[#2A2A3E] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#16C784] flex items-center justify-center">
                <span className="text-white font-bold text-sm">Q</span>
              </div>
              <span className="text-white font-bold text-lg">QMarket</span>
            </div>
            <p className="text-[#8B8BA7] text-sm">
              Live market dashboard for QExchange Minecraft server economy.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-3">Navigation</h3>
            <div className="flex flex-col space-y-2">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[#8B8BA7] hover:text-[#3B82F6] text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-white font-semibold mb-3">QExchange</h3>
            <p className="text-[#8B8BA7] text-sm">
              Commodity trading plugin for Minecraft Paper servers.
              <br />
              Trade Wheat, Iron, Gold, Diamond, and Netherite.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#2A2A3E] text-center">
          <p className="text-[#8B8BA7] text-xs">
            &copy; {new Date().getFullYear()} QMarket. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
