import React from 'react';
import { Phone, Mail, MapPin, ExternalLink, Clock, MessageSquare, AlertCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { QuotationForm } from '../components/forms/QuotationForm';
import { BusinessHours } from '../components/common/BusinessHours';
import { SEOHead } from '../components/common/SEOHead';

export const ContactPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Contact Us & Request a Quotation"
        description="Contact Hilti Applicator Services in Boirdadar, Chhattisgarh (496001). Request project quotations for chemical anchoring, core drilling, and rebar fixing."
        path="/contact"
        schemaType="LocalBusiness"
      />

      {/* Header */}
      <section className="bg-[#111111] text-white py-14 sm:py-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E31E24] mb-3">
              Direct Contact & Enquiries
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Get in Touch for Project Quotations
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
              We discuss and quote construction application services across Boirdadar, Raigarh district, and Chhattisgarh.
            </p>
          </div>
        </div>
      </section>

      {/* 2-Column Desktop, 1-Column Mobile Layout */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
            
            {/* Left 5 cols: Contact Details & Operating Hours */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Direct Channels Card */}
              <div className="bg-white border border-[#E5E5E5] p-6 sm:p-8 space-y-6">
                <div className="border-b border-[#E5E5E5] pb-4">
                  <h2 className="text-xl font-extrabold text-[#111111] tracking-tight">
                    Direct Contact Channels
                  </h2>
                  <p className="text-xs text-[#737373] mt-1">
                    Reach out directly by phone or email during business hours.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Phone */}
                  <div className="flex items-start gap-3.5 p-3.5 bg-[#F5F5F5] border border-[#E5E5E5]">
                    <div className="p-2 bg-[#111111] text-white shrink-0">
                      <Phone className="w-4 h-4 text-[#E31E24]" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#737373]">
                        Phone (Calls & Enquiries)
                      </div>
                      <a
                        href={`tel:${BUSINESS_CONFIG.phone}`}
                        className="text-base font-bold text-[#111111] hover:text-[#E31E24] transition-colors block mt-0.5"
                      >
                        {BUSINESS_CONFIG.phoneFormatted}
                      </a>
                      <span className="text-[11px] text-neutral-500">
                        Sat–Thu: 9:00 AM – 6:00 PM IST
                      </span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5 p-3.5 bg-[#F5F5F5] border border-[#E5E5E5]">
                    <div className="p-2 bg-[#111111] text-white shrink-0">
                      <Mail className="w-4 h-4 text-[#E31E24]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#737373]">
                        Email (Drawings & Inquiries)
                      </div>
                      <a
                        href={`mailto:${BUSINESS_CONFIG.email}`}
                        className="text-sm sm:text-base font-bold text-[#111111] hover:text-[#E31E24] transition-colors block mt-0.5 break-all"
                      >
                        {BUSINESS_CONFIG.email}
                      </a>
                      <span className="text-[11px] text-neutral-500">
                        Direct communication channel
                      </span>
                    </div>
                  </div>

                  {/* Physical Address */}
                  <div className="flex items-start gap-3.5 p-3.5 bg-[#F5F5F5] border border-[#E5E5E5]">
                    <div className="p-2 bg-[#111111] text-white shrink-0">
                      <MapPin className="w-4 h-4 text-[#E31E24]" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#737373]">
                        Business Location
                      </div>
                      <p className="text-sm font-bold text-[#111111] mt-0.5">
                        {BUSINESS_CONFIG.address.line1}, {BUSINESS_CONFIG.address.locality}
                      </p>
                      <p className="text-xs text-neutral-600">
                        {BUSINESS_CONFIG.address.state} {BUSINESS_CONFIG.address.postalCode}, {BUSINESS_CONFIG.address.country}
                      </p>
                      <a
                        href={BUSINESS_CONFIG.address.googleMapsSearchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#E31E24] hover:underline"
                      >
                        <span>Search Location on Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp Integration Status Notice */}
                  <div className="p-3.5 bg-neutral-100 border border-neutral-300 text-xs text-neutral-700">
                    <div className="flex items-center gap-2 font-bold text-neutral-900 mb-1">
                      <MessageSquare className="w-4 h-4 text-[#E31E24]" />
                      <span>WhatsApp Channel Note</span>
                    </div>
                    {BUSINESS_CONFIG.whatsAppEnabled ? (
                      <a
                        href={`https://wa.me/${BUSINESS_CONFIG.whatsAppNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-emerald-700 font-bold hover:underline"
                      >
                        <span>Click to Chat on WhatsApp</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <p className="text-neutral-600 text-[11px]">
                        WhatsApp channel is currently inactive pending registration confirmation with the business owner. Please use direct phone calls or email.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Business Hours Component with Live Status */}
              <BusinessHours showCurrentStatus={true} />
            </div>

            {/* Right 7 cols: Quotation Form */}
            <div className="lg:col-span-7">
              <QuotationForm />
            </div>

          </div>
        </div>
      </section>
    </>
  );
};
