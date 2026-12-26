import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, FileText, AlertTriangle, Phone, Mail } from 'lucide-react';
import { SERVICES_CONFIG, BUSINESS_CONFIG } from '../config/business';
import { ServiceCard } from '../components/common/ServiceCard';
import { SEOHead } from '../components/common/SEOHead';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const service = SERVICES_CONFIG.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  // Find related services
  const relatedServices = SERVICES_CONFIG.filter((s) =>
    service.relatedServiceSlugs.includes(s.slug)
  );

  return (
    <>
      <SEOHead
        title={service.title}
        description={service.shortDescription}
        path={`/services/${service.slug}`}
        schemaType="Service"
        serviceData={{
          name: service.title,
          description: service.shortDescription
        }}
      />

      {/* Header Breadcrumbs & Title */}
      <section className="bg-[#111111] text-white py-14 sm:py-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E31E24] hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Categories</span>
          </Link>

          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
              Proposed Service Category · On-Demand Availability
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              {service.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
              {service.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Main Details Body */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left 7 cols: In-depth Description, Use cases, Info required */}
            <div className="lg:col-span-7 space-y-10">
              
              {/* Detailed Description */}
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight mb-4">
                  Application Scope & Technical Overview
                </h2>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {service.fullDescription}
                </p>
              </div>

              {/* Technical Assessment Disclaimer (Mandatory) */}
              <div className="p-5 bg-amber-50/60 border border-amber-200 text-amber-950 space-y-2">
                <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Engineering Assessment Requirement</span>
                </div>
                <p className="text-xs text-amber-900/90 leading-relaxed">
                  Final application suitability, anchor capacity, and safety factors depend on actual site conditions, concrete grade, crack presence, edge distances, and qualified structural calculations. We execute installations in accordance with manufacturer technical specifications and your project engineer's structural design.
                </p>
              </div>

              {/* Potential Use Cases */}
              <div>
                <h3 className="text-lg font-bold text-[#111111] tracking-tight mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#E31E24]" />
                  <span>Common Application Use Cases</span>
                </h3>
                <ul className="space-y-2.5">
                  {service.potentialUseCases.map((useCase) => (
                    <li
                      key={useCase}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 bg-[#F5F5F5] p-3 border border-[#E5E5E5]"
                    >
                      <span className="w-1.5 h-1.5 bg-[#E31E24] rounded-full shrink-0 mt-1.5" />
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Project Information Customers Should Provide */}
              <div>
                <h3 className="text-lg font-bold text-[#111111] tracking-tight mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#E31E24]" />
                  <span>Important Project Information to Provide</span>
                </h3>
                <p className="text-xs text-[#737373] mb-3">
                  To help us assess technical feasibility and generate an accurate quotation, please share the following details:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.requiredProjectInfo.map((info) => (
                    <div
                      key={info}
                      className="p-3 bg-white border border-[#E5E5E5] text-xs text-neutral-800"
                    >
                      <strong className="block text-[#111111] mb-0.5">• Parameter:</strong>
                      {info}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 cols: Image & Quick Action Box */}
            <div className="lg:col-span-5 space-y-8">
              {/* Image Box */}
              <div className="border border-[#E5E5E5] bg-neutral-900 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-3 bg-neutral-900 text-white text-[11px] text-neutral-400">
                  Application visual: {service.title}
                </div>
              </div>

              {/* Action Box */}
              <div className="bg-[#111111] text-white p-6 sm:p-8 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E31E24]">
                    Consultation & Quotation
                  </span>
                  <h3 className="text-xl font-extrabold text-white tracking-tight mt-1">
                    Ready to Discuss This Application?
                  </h3>
                  <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                    Submit your drawings, anchor points, or site details. We prefill this service in our quotation form.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <Link
                    to={`/contact?service=${service.slug}`}
                    className="w-full py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#E31E24] hover:bg-[#c4151a] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <span>Enquire for {service.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <a
                    href={`tel:${BUSINESS_CONFIG.phone}`}
                    className="w-full py-3 px-4 text-xs font-bold uppercase tracking-wider text-white border border-neutral-700 hover:border-white transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#E31E24]" />
                    <span>Call {BUSINESS_CONFIG.phoneFormatted}</span>
                  </a>

                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}?subject=Enquiry%20regarding%20${encodeURIComponent(service.title)}`}
                    className="w-full py-3 px-4 text-xs font-bold uppercase tracking-wider text-neutral-300 border border-neutral-800 hover:text-white transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#E31E24]" />
                    <span>Send Email Enquiry</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-neutral-800 text-[11px] text-neutral-400">
                  <p>
                    <strong>Location:</strong> {BUSINESS_CONFIG.address.fullFormatted}
                  </p>
                  <p className="mt-1">
                    <strong>Business Hours:</strong> Sat – Thu, 9 AM – 6 PM IST (Friday Closed)
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Related Services */}
          {relatedServices.length > 0 && (
            <div className="mt-20 pt-12 border-t border-[#E5E5E5]">
              <div className="mb-8">
                <div className="text-xs font-bold uppercase tracking-wider text-[#E31E24]">
                  Complementary Solutions
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight mt-1">
                  Related Construction Applications
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedServices.map((rel) => (
                  <ServiceCard key={rel.id} service={rel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
