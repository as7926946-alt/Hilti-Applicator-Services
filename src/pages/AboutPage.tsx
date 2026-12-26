import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, HardHat, Ruler, Phone, ArrowUpRight, HelpCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { SEOHead } from '../components/common/SEOHead';
import heroImg from '../assets/images/hero_construction_anchoring_1791521427986.jpg';

export const AboutPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="About Us & Application Philosophy"
        description="Learn about Hilti Applicator Services in Boirdadar, Chhattisgarh. Our focus on precise anchor installation, site safety, and practical customer communication."
        path="/about"
      />

      {/* Hero Header */}
      <section className="bg-[#111111] text-white py-16 sm:py-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E31E24] mb-3">
              About Our Business
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Focused on Precision & Application Rigor
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
              Based in Boirdadar, Chhattisgarh, we provide specialized construction application assistance for contractors, engineers, and facility teams requiring dependable fixing solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left 7 cols: Business Overview & Philosophy */}
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="text-2xl font-extrabold text-[#111111] tracking-tight mb-4">
                  Business Overview & Regional Focus
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed">
                  <p>
                    {BUSINESS_CONFIG.displayName} operates from Housing Board Colony in Boirdadar (PIN 496001), serving local construction, commercial building, and industrial facility requirements in the Raigarh district and surrounding regions of Chhattisgarh.
                  </p>
                  <p>
                    Modern structural connections—whether installing heavy machinery foundation studs, post-fixing structural rebar, or extracting diamond cores—demand strict technical discipline. Small deviations in hole depth, dust evacuation, or resin dispensation can significantly affect ultimate anchor pull-out capacities.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#111111] tracking-tight mb-4">
                  Our Service Philosophy
                </h2>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  We believe in practical, transparent craftsmanship. Rather than making exaggerated performance claims or generic guarantees, we evaluate each task against manufacturer technical data sheets, substrate conditions, and structural engineer design criteria.
                </p>
              </div>

              {/* Editable Placeholder Callout */}
              <div className="p-5 bg-[#F5F5F5] border border-[#E5E5E5] text-xs text-neutral-600 space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#111111] uppercase tracking-wider text-[11px]">
                  <HelpCircle className="w-4 h-4 text-[#E31E24]" />
                  <span>Configurable Company Background Note</span>
                </div>
                <p>
                  As an editable business profile, details regarding specific past project case studies, client references, and proprietary machinery rosters can be updated in the central configuration file as verified records are supplied.
                </p>
              </div>
            </div>

            {/* Right 5 cols: Image & Commitments */}
            <div className="lg:col-span-5 space-y-8">
              <div className="relative border border-[#E5E5E5] bg-neutral-900 overflow-hidden">
                <img
                  src={heroImg}
                  alt="Industrial construction site application setting"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-4 bg-neutral-900 text-white border-t border-neutral-800">
                  <div className="text-xs uppercase tracking-wider text-[#E31E24] font-bold">
                    Location Base
                  </div>
                  <div className="text-sm font-semibold mt-0.5">
                    Housing Board Colony, Boirdadar, Chhattisgarh
                  </div>
                </div>
              </div>

              {/* Core Commitments */}
              <div className="bg-[#F5F5F5] border border-[#E5E5E5] p-6 space-y-5">
                <h3 className="text-base font-bold text-[#111111] tracking-tight border-b border-[#E5E5E5] pb-2">
                  Key Application Commitments
                </h3>

                <div className="flex items-start gap-3">
                  <Ruler className="w-5 h-5 text-[#E31E24] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">
                      Substrate & Specification Verification
                    </h4>
                    <p className="text-xs text-neutral-600 mt-1">
                      Confirmation of drill bit tolerances, hole depth markers, and correct nozzle dispensers for chemical mortars.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <HardHat className="w-5 h-5 text-[#E31E24] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">
                      Safety & Site Protocol
                    </h4>
                    <p className="text-xs text-neutral-600 mt-1">
                      Personal protective gear, dust evacuation using vacuum accessories where required, and adherence to site hazard guidelines.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#E31E24] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">
                      Clear Customer Communication
                    </h4>
                    <p className="text-xs text-neutral-600 mt-1">
                      Clear agreements on mobilization schedules, power/water provisions, consumables, and on-site testing requirements.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#111111] text-white border-t border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Discuss Your Specific Project Scope
          </h2>
          <p className="mt-3 text-sm text-neutral-400">
            Have questions regarding anchor types, concrete drilling dimensions, or site assistance? Contact us directly.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#E31E24] hover:bg-[#c4151a] transition-all inline-flex items-center gap-2"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={`tel:${BUSINESS_CONFIG.phone}`}
              className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white border border-neutral-700 hover:border-white transition-all inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#E31E24]" />
              <span>Call {BUSINESS_CONFIG.phoneFormatted}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
