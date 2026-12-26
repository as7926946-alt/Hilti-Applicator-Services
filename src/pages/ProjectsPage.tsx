import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowUpRight, HelpCircle } from 'lucide-react';
import { GALLERY_CONFIG } from '../config/business';
import { Lightbox } from '../components/common/Lightbox';
import { SEOHead } from '../components/common/SEOHead';

export const ProjectsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const categories = useMemo(() => {
    const list = Array.from(new Set(GALLERY_CONFIG.map((item) => item.category)));
    return ['All', ...list];
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_CONFIG;
    return GALLERY_CONFIG.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <SEOHead
        title="Construction Applications & Reference Gallery"
        description="Demonstration reference visual gallery of chemical anchoring, rebar dowelling, and diamond core drilling applications. Clear demonstration disclaimer."
        path="/projects"
      />

      {/* Header */}
      <section className="bg-[#111111] text-white py-16 sm:py-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E31E24] mb-3">
              Application Visuals
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Application Gallery & References
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
              Illustrative visual references demonstrating chemical anchoring installations, post-installed rebar connections, and core drilling methods.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Mandatory Demonstration Notice Banner */}
          <div className="mb-10 p-5 bg-amber-50 border border-amber-200 text-amber-950">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-bold text-amber-900 uppercase tracking-wide">
                  Demonstration Notice & Integrity Policy
                </h2>
                <p className="text-xs text-amber-800/90 mt-1 leading-relaxed">
                  The photographs shown in this gallery serve strictly as design and method demonstration placeholders. They represent standard industry application practices and do not constitute verified past projects completed by this business. As verified project documentation becomes available, verified photos can be uploaded to replace these placeholders.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Filter Controls - Functional buttons with active state */}
          <div className="flex items-center gap-1.5 p-1.5 bg-neutral-200 border border-[#E5E5E5] w-fit mb-8 overflow-x-auto max-w-full">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === category
                    ? 'bg-[#111111] text-white shadow-sm'
                    : 'text-[#202020] hover:text-[#111111] hover:bg-neutral-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <article
                key={item.id}
                onClick={() => handleOpenLightbox(index)}
                className="group relative bg-white border border-[#E5E5E5] overflow-hidden cursor-pointer hover:border-[#111111] transition-all"
              >
                <div className="aspect-[4/3] bg-neutral-900 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  
                  <div className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider bg-black/70 text-amber-300 px-2 py-1 border border-neutral-700">
                    Demonstration Reference
                  </div>
                </div>

                <div className="p-5">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-[#E31E24] mb-1">
                    {item.category}
                  </div>
                  <h3 className="text-base font-bold text-[#111111] tracking-tight group-hover:text-[#E31E24] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#737373] mt-2 line-clamp-2 leading-relaxed">
                    {item.caption}
                  </p>
                  <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-bold text-[#111111]">
                    <span>Click to enlarge</span>
                    <span className="text-[#E31E24]">↗</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Configuration Note */}
          <div className="mt-12 p-4 bg-white border border-[#E5E5E5] flex items-center gap-2 text-xs text-[#737373]">
            <HelpCircle className="w-4 h-4 text-neutral-400 shrink-0" />
            <span>
              Gallery entries are configured centrally in <code className="bg-neutral-100 px-1 py-0.5 text-neutral-900">src/config/business.ts</code>. Real completed project photos and case studies can be added directly to the configuration.
            </span>
          </div>

          {/* Bottom Enquiry CTA */}
          <div className="mt-16 bg-[#111111] text-white p-8 sm:p-12 text-center">
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Have a Similar Site Requirement in Chhattisgarh?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 mt-2 max-w-xl mx-auto">
              Send us your project drawings, site location, and application details to receive an itemized quotation.
            </p>
            <div className="mt-6">
              <Link
                to="/contact"
                className="px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#E31E24] hover:bg-[#c4151a] transition-all inline-flex items-center gap-2"
              >
                <span>Request Project Quotation</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Lightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </>
  );
};
