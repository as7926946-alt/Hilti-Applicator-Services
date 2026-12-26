import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E5E5] transition-all">
      {/* Top Bar Contract: 3 zones, gap-8 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        
        {/* Zone 1: Brand Wordmark (Single text element in display font) */}
        <Link
          to="/"
          className="text-lg sm:text-xl font-extrabold tracking-tight text-[#111111] hover:text-[#E31E24] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
        >
          <span className="w-3.5 h-6 bg-[#E31E24] inline-block shrink-0" aria-hidden="true" />
          <span>{BUSINESS_CONFIG.displayName}</span>
        </Link>

        {/* Zone 2: 4-5 Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#202020]">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  active 
                    ? 'text-[#E31E24] font-bold' 
                    : 'text-[#202020] hover:text-[#E31E24]'
                }`}
              >
                {link.name}
                {active && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#E31E24]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action (Prominent red Get a Quote button) + Quick phone */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href={`tel:${BUSINESS_CONFIG.phone}`}
            className="flex items-center gap-1.5 text-xs font-bold text-[#111111] hover:text-[#E31E24] transition-colors whitespace-nowrap px-2 py-2"
            title="Call Our Team"
          >
            <Phone className="w-3.5 h-3.5 text-[#E31E24]" />
            <span>{BUSINESS_CONFIG.phoneFormatted}</span>
          </a>

          <Link
            to="/contact"
            className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#E31E24] hover:bg-[#c4151a] shadow-sm transition-all whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={`tel:${BUSINESS_CONFIG.phone}`}
            aria-label="Call business"
            className="p-2.5 text-[#111111] hover:text-[#E31E24] transition-colors"
          >
            <Phone className="w-5 h-5 text-[#E31E24]" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="p-2.5 text-[#111111] hover:text-[#E31E24] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 bottom-0 bg-white border-t border-[#E5E5E5] z-50 overflow-y-auto px-6 py-8 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#737373] pb-2 border-b border-neutral-100">
              Menu Navigation
            </div>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block text-xl font-bold py-2.5 transition-colors ${
                  isActive(link.path)
                    ? 'text-[#E31E24]'
                    : 'text-[#111111] hover:text-[#E31E24]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-8 border-t border-[#E5E5E5] space-y-4 mt-8">
            <div className="text-xs text-[#737373] leading-relaxed">
              <span className="font-semibold text-[#111111]">Location:</span> {BUSINESS_CONFIG.address.fullFormatted}
            </div>

            <a
              href={`tel:${BUSINESS_CONFIG.phone}`}
              className="flex items-center justify-center gap-2 w-full py-3 text-sm font-bold text-[#111111] border border-[#111111] hover:bg-neutral-100 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E31E24]" />
              <span>Call {BUSINESS_CONFIG.phoneFormatted}</span>
            </a>

            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 w-full py-3 text-sm font-bold uppercase tracking-wider text-white bg-[#E31E24] hover:bg-[#c4151a] transition-colors"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
