import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG, SERVICES_CONFIG } from '../../config/business';
import { BusinessHours } from '../common/BusinessHours';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111111] text-white border-t border-neutral-800">
      {/* Top CTA Banner in Footer */}
      <div className="border-b border-neutral-800/80 bg-[#171717]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              Planning a structural fixing or core drilling requirement?
            </h3>
            <p className="text-sm text-neutral-400 mt-1 max-w-xl">
              Discuss feasibility, hole dimensions, anchor specifications, and project scheduling directly with our team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={`tel:${BUSINESS_CONFIG.phone}`}
              className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-white border border-neutral-700 hover:border-white transition-colors"
            >
              Call {BUSINESS_CONFIG.phoneFormatted}
            </a>
            <Link
              to="/contact"
              className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#E31E24] hover:bg-[#c4151a] transition-colors"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Col 1: Brand & Contact Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-6 bg-[#E31E24] inline-block shrink-0" aria-hidden="true" />
              <span className="text-xl font-extrabold tracking-tight text-white">
                {BUSINESS_CONFIG.displayName}
              </span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Construction application services for civil, commercial, and industrial project requirements in Boirdadar and Chhattisgarh.
            </p>
            <div className="pt-2 space-y-2.5 text-xs text-neutral-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5" />
                <div>
                  <p>{BUSINESS_CONFIG.address.line1}, {BUSINESS_CONFIG.address.locality}</p>
                  <p>{BUSINESS_CONFIG.address.state} {BUSINESS_CONFIG.address.postalCode}, {BUSINESS_CONFIG.address.country}</p>
                  <a
                    href={BUSINESS_CONFIG.address.googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-neutral-400 hover:text-white mt-1 underline"
                  >
                    <span>View Map Location</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E31E24] shrink-0" />
                <a
                  href={`tel:${BUSINESS_CONFIG.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS_CONFIG.phoneFormatted}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E31E24] shrink-0" />
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {BUSINESS_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-neutral-800 pb-2 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Homepage
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us & Approach
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Proposed Services Overview
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Applications Gallery (Demonstration)
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact & Request Quotation
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Proposed Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-neutral-800 pb-2 mb-4">
              Application Categories
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              {SERVICES_CONFIG.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Business Schedule (Single Source of Truth) */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-neutral-800 pb-2 mb-4">
              Weekly Business Hours
            </h4>
            <BusinessHours compact />
            
            <div className="mt-4 p-3 bg-neutral-900 border border-neutral-800 text-[11px] text-neutral-400">
              <div className="flex items-center gap-1.5 text-neutral-300 font-semibold mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#E31E24]" />
                <span>Notice on Enquiries</span>
              </div>
              <p>
                Friday enquiries are received and queued for review on Saturday morning.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Notice & Copyright */}
        <div className="mt-16 pt-8 border-t border-neutral-800/80 text-xs text-neutral-500 space-y-4">
          <p className="leading-relaxed">
            {BUSINESS_CONFIG.legalNotice}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-400">
            <div>
              © {currentYear} {BUSINESS_CONFIG.displayName}. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <a
                href={BUSINESS_CONFIG.address.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Boirdadar, Chhattisgarh
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
