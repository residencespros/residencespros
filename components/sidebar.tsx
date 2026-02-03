import Image from "next/image"
import { Play } from "lucide-react"

export function Sidebar() {
  return (
    <aside className="w-full lg:w-80 space-y-6">
      {/* Image Ad */}
      <div className="bg-white rounded-xl border border-[#e2e8f0] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="p-4 border-b border-[#e2e8f0]">
          <span className="text-xs font-medium text-[#64748b] uppercase tracking-wider">
            Sponsored
          </span>
        </div>
        <div className="relative aspect-[4/3]">
          <Image
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&auto=format&fit=crop&q=60"
            alt="Real estate investment opportunity"
            fill
            className="object-cover"
          />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-[#06477f] mb-2">
            Start Your Real Estate Journey
          </h3>
          <p className="text-sm text-[#64748b] mb-3">
            Get exclusive access to off-market deals and investor opportunities.
          </p>
          <button className="w-full px-4 py-2.5 bg-white border-2 border-[#1585e3] text-[#1585e3] font-semibold rounded-lg hover:bg-[#1585e3] hover:text-white transition-all duration-300">
            Learn More
          </button>
        </div>
      </div>

      {/* Video Ad */}
      <div className="bg-white rounded-xl border border-[#e2e8f0] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="p-4 border-b border-[#e2e8f0]">
          <span className="text-xs font-medium text-[#64748b] uppercase tracking-wider">
            Featured Video
          </span>
        </div>
        <div className="relative aspect-video bg-[#06477f] group cursor-pointer">
          <Image
            src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&auto=format&fit=crop&q=60"
            alt="Property tour video thumbnail"
            fill
            className="object-cover opacity-80 group-hover:opacity-70 transition-opacity"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-7 h-7 text-[#1585e3] ml-1" fill="#1585e3" />
            </div>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-[#06477f] mb-2">
            How to Find Off-Market Deals
          </h3>
          <p className="text-sm text-[#64748b]">
            Watch our expert guide on finding the best private real estate opportunities.
          </p>
        </div>
      </div>

      {/* Newsletter Signup */}
      <div className="bg-gradient-to-br from-[#06477f] to-[#1585e3] rounded-xl p-6 text-white">
        <h3 className="font-bold text-lg mb-2">
          Get New Listings First
        </h3>
        <p className="text-white/80 text-sm mb-4">
          Subscribe to receive alerts for new off-market properties matching your criteria.
        </p>
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-4 py-3 rounded-lg text-[#1a1a1a] placeholder:text-[#64748b] mb-3 focus:outline-none focus:ring-2 focus:ring-white/50"
        />
        <button className="w-full px-4 py-3 bg-white text-[#06477f] font-semibold rounded-lg hover:bg-[#f1f5f9] transition-colors">
          Subscribe
        </button>
      </div>
    </aside>
  )
}
