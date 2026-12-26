import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, ArrowUpRight, ArrowRight, ChevronDown, Check, Shield, MapPin } from 'lucide-react';
import { BUSINESS_CONFIG, SERVICES_CONFIG, GALLERY_CONFIG } from '../config/business';
import { ServiceCard } from '../components/common/ServiceCard';
import { Lightbox } from '../components/common/Lightbox';
import { SEOHead } from '../components/common/SEOHead';
import heroImg from '../assets/images/hero_construction_anchoring_1791521427986.jpg';

export const HomePage: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const openLightboxWith = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <SEOHead
        title="Precision Application Services"
        description="Contact Hilti Applicator Services in Boirdadar, Chhattisgarh, to discuss construction application requirements and request a quotation."
        path="/"
        schemaType="LocalBusiness"
      />

      {/* 5A. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center bg-[#111111] overflow-hidden">
        {/* Background photo with darkened scrim */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Industrial construction site with anchoring and reinforcement work in progress"
            className="w-full h-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            {/* Unboxed Eyebrow Metadata (Zero-Pill Discipline) */}
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E31E24] mb-4">
              <span>Construction Application Services</span>
              <span className="text-neutral-500">·</span>
              <span className="text-neutral-300 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#E31E24]" />
                Boirdadar, Chhattisgarh, India
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] text-balance">
              Precision Application. Reliable Construction Solutions.
            </h1>

            {/* Supporting Text */}
            <p className="mt-6 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
              Professional application services for construction, industrial, and infrastructure project requirements in Boirdadar, Chhattisgarh.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#E31E24] hover:bg-[#c4151a] transition-all shadow-md inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${BUSINESS_CONFIG.phone}`}
                className="px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white border border-neutral-600 hover:border-white hover:bg-white/5 transition-all inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#E31E24]" />
                <span>Call Our Team</span>
              </a>
            </div>

            {/* Three concise value statements below buttons */}
            <div className="mt-12 pt-8 border-t border-neutral-800 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {BUSINESS_CONFIG.valueStatements.map((val) => (
                <div key={val.title} className="space-y-1">
                  <div className="flex items-center gap-1.5 text-sm font-bold text-white tracking-tight">
                    <Check className="w-4 h-4 text-[#E31E24] shrink-0" />
                    <span>{val.title}</span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5B. SERVICES SECTION */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#E31E24] mb-2">
                Proposed Service Categories
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
                Application Solutions for Your Project
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#737373] max-w-2xl leading-relaxed">
                Explore our construction application service categories and contact us to discuss your specific requirements.
              </p>
            </div>
            <Link
              to="/services"
              className="text-xs font-bold uppercase tracking-wider text-[#111111] hover:text-[#E31E24] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <span>View All 8 Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES_CONFIG.slice(0, 8).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="mt-10 p-4 bg-white border border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#737373]">
            <p>
              <strong className="text-[#111111]">Technical Note:</strong> Categories are proposed based on standard industrial application capabilities. Service execution and suitability are confirmed upon review of drawings, base materials, and site accessibility.
            </p>
            <Link
              to="/contact"
              className="text-xs font-bold text-[#E31E24] hover:underline whitespace-nowrap"
            >
              Consult On Feasibility →
            </Link>
          </div>
        </div>
      </section>

      {/* 5C. WHY CHOOSE US */}
      <section className="py-20 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <div className="text-xs font-bold uppercase tracking-wider text-[#E31E24] mb-2">
              Our Professional Standards
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              A Practical, Professional Approach
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-400 leading-relaxed">
              We focus on practical execution, following product manufacturer guidelines, site safety guidelines, and open customer coordination.
            </p>
          </div>

          {/* 4 Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUSINESS_CONFIG.whyChooseUs.map((feature, idx) => (
              <div
                key={feature.title}
                className="bg-[#1c1c1c] border border-neutral-800 p-6 flex flex-col justify-between hover:border-neutral-700 transition-colors"
              >
                <div>
                  <div className="text-xs font-mono text-[#E31E24] font-bold mb-3">
                    0{idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5D. INDUSTRIES SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-bold uppercase tracking-wider text-[#E31E24] mb-2">
              Customer Sectors
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              Serving Key Construction Disciplines
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#737373] leading-relaxed">
              We discuss and quote project requirements across residential, commercial, industrial, and infrastructure sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUSINESS_CONFIG.industries.map((ind) => (
              <div
                key={ind.name}
                className="p-6 bg-[#F5F5F5] border border-[#E5E5E5] hover:border-[#111111] transition-colors"
              >
                <h3 className="text-base font-bold text-[#111111] tracking-tight">
                  {ind.name}
                </h3>
                <p className="mt-2 text-xs text-[#737373] leading-relaxed">
                  {ind.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5E. HOW IT WORKS */}
      <section className="py-20 bg-[#F5F5F5] border-y border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <div className="text-xs font-bold uppercase tracking-wider text-[#E31E24] mb-2">
              Workflow Overview
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              How We Work With You
            </h2>
            <p className="mt-3 text-sm text-[#737373]">
              Four direct steps from initial enquiry to site confirmation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {BUSINESS_CONFIG.processSteps.map((step) => (
              <div
                key={step.step}
                className="bg-white border border-[#E5E5E5] p-6 relative flex flex-col justify-between"
              >
                <div>
                  <span className="text-2xl font-black text-[#E31E24] font-mono block mb-3">
                    {step.step}
                  </span>
                  <h3 className="text-base font-bold text-[#111111] tracking-tight mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#737373] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/contact"
              className="px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#E31E24] hover:bg-[#c4151a] transition-all inline-flex items-center gap-2"
            >
              <span>Start With Step 01 — Share Requirements</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5F. PROJECT GALLERY PREVIEW */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#E31E24] mb-2">
                Application Visuals
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
                Construction Applications & Project Work
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#737373] max-w-xl">
                Demonstration visual examples of standard chemical anchoring, diamond coring, and rebar installations.
              </p>
            </div>
            <Link
              to="/projects"
              className="text-xs font-bold uppercase tracking-wider text-[#111111] hover:text-[#E31E24] inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Demonstration Notice */}
          <div className="mb-6 p-3 bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
            <Shield className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              <strong>Demonstration Imagery:</strong> The photos below are illustrative references for standard engineering application techniques and are not presented as completed projects by this business.
            </span>
          </div>

          {/* Grid Preview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_CONFIG.slice(0, 3).map((item, index) => (
              <div
                key={item.id}
                onClick={() => openLightboxWith(index)}
                className="group relative cursor-pointer bg-neutral-900 border border-[#E5E5E5] overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                  <span className="text-[10px] uppercase font-bold text-[#E31E24] tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-neutral-300 mt-1 line-clamp-1">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5G. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 bg-[#F5F5F5] border-t border-[#E5E5E5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-xs font-bold uppercase tracking-wider text-[#E31E24] mb-2">
              Common Questions
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-[#737373]">
              Clear information regarding services, quotations, project coverage, and working hours.
            </p>
          </div>

          <div className="space-y-3">
            {BUSINESS_CONFIG.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={faq.question}
                  className="bg-white border border-[#E5E5E5]"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full py-4 px-6 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#111111] hover:text-[#E31E24] transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#737373] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E31E24]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#737373] leading-relaxed border-t border-neutral-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5H. CONTACT CTA */}
      <section className="py-20 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-[#E31E24] mb-2">
              Project Consultation
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Let's Discuss Your Next Project
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
              Tell us what your project requires, and contact us to discuss availability, application details, and quotation options.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#E31E24] hover:bg-[#c4151a] transition-all shadow-md inline-flex items-center gap-2"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${BUSINESS_CONFIG.phone}`}
                className="px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white border border-neutral-700 hover:border-white transition-all inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#E31E24]" />
                <span>Call Now ({BUSINESS_CONFIG.phoneFormatted})</span>
              </a>
              <a
                href={`mailto:${BUSINESS_CONFIG.email}`}
                className="px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-neutral-300 border border-neutral-800 hover:text-white hover:border-neutral-700 transition-all inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-[#E31E24]" />
                <span>Send an Email</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox for Gallery Preview */}
      <Lightbox
        items={GALLERY_CONFIG}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </>
  );
};
