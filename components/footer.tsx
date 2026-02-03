import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react"

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/careers", label: "Careers" },
  { href: "/press", label: "Press" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
]

const categoryLinks = [
  { href: "/listings?type=off-market", label: "Off-Market Homes" },
  { href: "/listings?type=direct-sale", label: "Direct Owner Sales" },
  { href: "/listings?type=rent-to-own", label: "Rent-to-Own" },
  { href: "/listings?type=investor", label: "Investor Deals" },
  { href: "/listings?type=military", label: "Military Housing" },
  { href: "/listings?type=commercial", label: "Commercial Properties" },
]

const resourceLinks = [
  { href: "/blogs", label: "Blog" },
  { href: "/guides", label: "Buyer Guides" },
  { href: "/calculators", label: "Mortgage Calculator" },
  { href: "/faqs", label: "FAQs" },
  { href: "/support", label: "Support" },
]

export function Footer() {
  return (
    <footer className="bg-[#06477f] text-white">
      {/* Main Footer */}
      <div className="w-full px-4 md:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold text-white">
                RESIDENCES<span className="text-[#1585e3]">PROS</span>
              </span>
            </Link>
            <p className="text-white/70 mb-6 leading-relaxed">
              The premier private real estate marketplace. Find exclusive off-market homes, 
              direct owner sales, and investment opportunities — all without agents or commissions.
            </p>
            <div className="flex items-center gap-3">
              {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1585e3] transition-colors"
                  aria-label="Social media link"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Categories</h3>
            <ul className="space-y-3">
              {categoryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-3 mb-6">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-white/70">
                <Mail className="w-5 h-5 text-[#1585e3]" />
                <a href="mailto:info@residencespros.com" className="hover:text-white transition-colors">
                  info@residencespros.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Phone className="w-5 h-5 text-[#1585e3]" />
                <a href="tel:+18001234567" className="hover:text-white transition-colors">
                  1-800-123-4567
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 text-[#1585e3] flex-shrink-0" />
                <span>
                  123 Real Estate Blvd<br />
                  Suite 100<br />
                  Austin, TX 78701
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="w-full px-4 md:px-8 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/60 text-sm">
            <p>
              &copy; {new Date().getFullYear()} ResidencesPros. All rights reserved.
            </p>
            <p>
              This is NOT an MLS or brokerage. All listings are private and off-market.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
