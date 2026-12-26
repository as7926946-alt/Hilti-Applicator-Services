import React, { useState, useMemo } from 'react';
import { Search, AlertCircle } from 'lucide-react';
import { SERVICES_CONFIG } from '../config/business';
import { ServiceCard } from '../components/common/ServiceCard';
import { SEOHead } from '../components/common/SEOHead';

export const ServicesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return SERVICES_CONFIG;
    return SERVICES_CONFIG.filter(
      s => s.title.toLowerCase().includes(q) ||
           s.shortDescription.toLowerCase().includes(q) ||
           s.potentialUseCases.some(u => u.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  return (
    <>
      <SEOHead
        title="Construction Application Services & Solutions"
        description="Explore proposed construction application service categories in Boirdadar, Chhattisgarh: chemical anchoring, rebar fixing, core drilling, firestop, and fastening."
        path="/services"
      />

      {/* Header */}
      <section className="bg-[#111111] text-white py-16 sm:py-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E31E24] mb-3">
              Application Capabilities
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Proposed Service Categories
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
              Explore our core construction application categories. Contact our team in Boirdadar to confirm availability and discuss technical requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Services Listing */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Search bar & Notice */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-10">
            <div className="relative max-w-md w-full">
              <label htmlFor="search-services" className="sr-only">Search services</label>
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
              <input
                id="search-services"
                type="text"
                placeholder="Search services (e.g., anchoring, coring, rebar)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#E5E5E5] text-[#111111] focus:outline-none focus:border-[#111111] transition-colors"
              />
            </div>
            <div className="text-xs text-[#737373]">
              Showing <strong>{filteredServices.length}</strong> of {SERVICES_CONFIG.length} proposed categories
            </div>
          </div>

          {/* Technical assessment disclaimer banner */}
          <div className="mb-10 p-4 bg-white border border-[#E5E5E5] flex items-start gap-3 text-xs text-[#737373]">
            <AlertCircle className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#111111]">Application Suitability Notice:</strong> Load capacities, anchor embedment depths, and chemical performance depend strictly on base material conditions (concrete grade, cracking, moisture), anchor geometry, and qualified structural assessment. We do not provide structural engineering design certifications.
            </div>
          </div>

          {/* Grid */}
          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white border border-[#E5E5E5] p-8">
              <p className="text-base font-bold text-[#111111]">
                No matching service categories found.
              </p>
              <p className="text-xs text-[#737373] mt-1">
                Try searching for terms such as "chemical", "drilling", "rebar", or "fastening".
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-4 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#111111] hover:bg-neutral-800 transition-colors"
              >
                Clear Search Filter
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
