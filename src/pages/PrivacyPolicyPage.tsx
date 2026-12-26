import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { SEOHead } from '../components/common/SEOHead';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Privacy Policy"
        description="Privacy policy and data handling practices for Hilti Applicator Services in Boirdadar, Chhattisgarh."
        path="/privacy-policy"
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
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            Last updated: October 2026 · {BUSINESS_CONFIG.displayName}
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8 text-neutral-800 text-sm sm:text-base leading-relaxed">
          <div className="p-4 bg-[#F5F5F5] border border-[#E5E5E5] flex items-start gap-3 text-xs text-neutral-700">
            <Shield className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5" />
            <span>
              This privacy policy outlines how <strong>{BUSINESS_CONFIG.displayName}</strong> collects, utilizes, and protects information submitted through our website and direct communication channels.
            </span>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111111] mb-3">
              1. Information We Collect
            </h2>
            <p>
              We collect information that you voluntarily provide when submitting a quotation request or contacting us via phone or email. This may include:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-neutral-700 text-sm">
              <li>Your full name and contact telephone number.</li>
              <li>Your email address (if provided).</li>
              <li>Your company or contracting firm name (if provided).</li>
              <li>Project site location in Chhattisgarh or adjoining areas.</li>
              <li>Technical project requirements, drawings, anchor specifications, or site photos shared by you.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111111] mb-3">
              2. How We Use Submitted Information
            </h2>
            <p>
              Any information you provide is utilized solely for legitimate business purposes connected with your enquiry, including:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-neutral-700 text-sm">
              <li>Evaluating application feasibility, hole drilling depths, and consumable quantities.</li>
              <li>Preparing and communicating accurate quotation proposals.</li>
              <li>Coordinating site visit schedules, technician deployment, and mobilization arrangements.</li>
              <li>Direct customer follow-up via phone call or email regarding your project status.</li>
            </ul>
            <p className="mt-3 text-sm">
              We do not sell, rent, or distribute your contact details to third-party marketing companies.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111111] mb-3">
              3. Data Retention and Security
            </h2>
            <p>
              We implement reasonable physical and procedural measures to safeguard the integrity of project communications. Project details are retained for records relevant to ongoing or concluded customer consultations.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111111] mb-3">
              4. Cookies and Web Analytics
            </h2>
            <p>
              This website uses standard functional browser storage to maintain session states and form preferences. We do not employ third-party tracking networks or invasive behavioral trackers.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111111] mb-3">
              5. Contact Us Regarding Your Data
            </h2>
            <p>
              If you wish to update, review, or request deletion of any contact information previously submitted, please contact us at:
            </p>
            <div className="mt-3 p-4 bg-[#F5F5F5] border border-[#E5E5E5] text-xs space-y-1">
              <p><strong>Business:</strong> {BUSINESS_CONFIG.displayName}</p>
              <p><strong>Address:</strong> {BUSINESS_CONFIG.address.fullFormatted}</p>
              <p><strong>Email:</strong> {BUSINESS_CONFIG.email}</p>
              <p><strong>Phone:</strong> {BUSINESS_CONFIG.phoneFormatted}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
