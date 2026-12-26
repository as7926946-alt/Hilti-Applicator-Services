import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { SEOHead } from '../components/common/SEOHead';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="404 - Page Not Found"
        description="The requested page could not be located. Return to Hilti Applicator Services homepage."
        path="/404"
      />

      <section className="min-h-[70vh] flex items-center justify-center bg-[#F5F5F5] py-20 px-4">
        <div className="max-w-lg w-full bg-white border border-[#E5E5E5] p-8 sm:p-12 text-center">
          <div className="text-4xl sm:text-5xl font-black font-mono text-[#E31E24] mb-2">
            404
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">
            Page Not Found
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-[#737373] leading-relaxed">
            The page you are looking for does not exist or has been moved. Explore our core services or contact our Boirdadar team.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="w-full sm:w-auto px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#E31E24] hover:bg-[#c4151a] transition-colors inline-flex items-center justify-center gap-2"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Back to Homepage</span>
            </Link>
            <Link
              to="/services"
              className="w-full sm:w-auto px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#111111] border border-[#111111] hover:bg-neutral-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Explore Services</span>
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E5E5E5] text-xs text-[#737373]">
            <span>Need immediate project support? Call </span>
            <a href={`tel:${BUSINESS_CONFIG.phone}`} className="font-bold text-[#111111] hover:text-[#E31E24]">
              {BUSINESS_CONFIG.phoneFormatted}
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
