import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { SEOHead } from '../components/common/SEOHead';

export const TermsPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Terms & Conditions"
        description="Terms and conditions for quotation requests and application services with Hilti Applicator Services in Boirdadar, Chhattisgarh."
        path="/terms"
      />

      <section className="bg-[#111111] text-white py-14 sm:py-16 border-b border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E31E24] hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Homepage</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Terms & Conditions
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            Last updated: October 2026 · {BUSINESS_CONFIG.displayName}
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8 text-neutral-800 text-sm sm:text-base leading-relaxed">
          <div className="p-4 bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-3 text-xs leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong>Trademark & Affiliation Disclaimer:</strong> {BUSINESS_CONFIG.legalNotice}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111111] mb-3">
              1. Scope of Website Information
            </h2>
            <p>
              The content published on this website is provided for informational and consultation purposes regarding specialized construction application services. Service listings, descriptions, and proposed categories do not constitute binding commercial offers or unconditional guarantees of suitability for any particular structural purpose.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111111] mb-3">
              2. Technical Feasibility & Structural Responsibility
            </h2>
            <p>
              Construction fastening, chemical anchoring, post-installed rebar fixing, and diamond core drilling require thorough verification of site substrates (such as concrete strength, cracks, rebars, moisture, and temperature).
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-neutral-700 text-sm">
              <li>Clients and structural engineers are responsible for specifying appropriate load calculations, safety factors, and anchor embedment requirements.</li>
              <li>Our team executes application work in adherence to technical instructions and provided engineering specifications, but does not provide structural engineering design certifications.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111111] mb-3">
              3. Quotations and Service Execution
            </h2>
            <p>
              Estimates and quotations provided via phone, email, or online forms are based on customer-supplied parameters. Official work confirmation is contingent upon mutual agreement regarding site readiness, power/water provisions, scaffolding/safety access, and mobilization timelines.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111111] mb-3">
              4. Demonstration Imagery
            </h2>
            <p>
              Visual assets presented in galleries or service previews are illustrative placeholders demonstrating industry-standard application methods. They are not represented as completed works unless explicitly documented as verified projects.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111111] mb-3">
              5. Governing Jurisdiction
            </h2>
            <p>
              Any inquiries, commercial agreements, or disputes related to services provided by {BUSINESS_CONFIG.displayName} shall be subject to the applicable laws of India and the jurisdiction of competent courts in Chhattisgarh.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
