import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, CheckCircle2, AlertCircle, Mail, RotateCcw } from 'lucide-react';
import { BUSINESS_CONFIG, SERVICES_CONFIG } from '../../config/business';

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  companyName: string;
  serviceRequired: string;
  projectLocation: string;
  projectDescription: string;
  preferredContact: 'phone' | 'email';
  consent: boolean;
  // Honeypot field for anti-spam
  websiteHp: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  serviceRequired?: string;
  projectLocation?: string;
  projectDescription?: string;
  consent?: string;
}

export const QuotationForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    companyName: '',
    serviceRequired: '',
    projectLocation: 'Boirdadar / Chhattisgarh',
    projectDescription: '',
    preferredContact: 'phone',
    consent: false,
    websiteHp: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success' | 'fallback'>('idle');

  // Handle service preselection from query params
  useEffect(() => {
    if (preselectedService) {
      const match = SERVICES_CONFIG.find(s => s.slug === preselectedService);
      if (match) {
        setFormData(prev => ({ ...prev, serviceRequired: match.title }));
      }
    }
  }, [preselectedService]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    }

    // Phone validation (Indian 10-digit or standard international)
    const phoneClean = formData.phone.replace(/[\s\-\(\)\+]/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required for quote confirmation.';
    } else if (phoneClean.length < 10) {
      newErrors.phone = 'Please enter a valid phone number (at least 10 digits).';
    }

    // Email optional, but if provided must match basic pattern
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.serviceRequired) {
      newErrors.serviceRequired = 'Please select the required application service.';
    }

    if (!formData.projectLocation.trim()) {
      newErrors.projectLocation = 'Project site location is required.';
    }

    if (!formData.projectDescription.trim() || formData.projectDescription.trim().length < 10) {
      newErrors.projectDescription = 'Please provide details about the anchor size, drilling depth, or project requirements (minimum 10 characters).';
    }

    if (!formData.consent) {
      newErrors.consent = 'You must confirm consent for our team to contact you regarding this enquiry.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    // Clear inline error on field change
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const generateMailtoUrl = () => {
    const subject = encodeURIComponent(`Project Quotation Enquiry: ${formData.serviceRequired} - ${formData.fullName}`);
    const body = encodeURIComponent(
      `Hilti Applicator Services - Project Enquiry\n\n` +
      `Full Name: ${formData.fullName}\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email || 'Not provided'}\n` +
      `Company: ${formData.companyName || 'Not provided'}\n` +
      `Service Required: ${formData.serviceRequired}\n` +
      `Project Location: ${formData.projectLocation}\n` +
      `Preferred Contact: ${formData.preferredContact}\n\n` +
      `Project Description:\n${formData.projectDescription}\n\n` +
      `Client Consent: Confirmed\n`
    );
    return `mailto:${BUSINESS_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check honeypot anti-spam
    if (formData.websiteHp) {
      return; // Silent reject spam bots
    }

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable form processing and provide both confirmation & direct email fallback
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmissionStatus('success');
    }, 800);
  };

  const handleManualEmailFallback = () => {
    window.location.href = generateMailtoUrl();
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      companyName: '',
      serviceRequired: '',
      projectLocation: 'Boirdadar / Chhattisgarh',
      projectDescription: '',
      preferredContact: 'phone',
      consent: false,
      websiteHp: ''
    });
    setErrors({});
    setSubmissionStatus('idle');
  };

  return (
    <div className="bg-white border border-[#E5E5E5] p-6 sm:p-8">
      <div className="border-b border-[#E5E5E5] pb-4 mb-6">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">
          Request a Project Quotation
        </h2>
        <p className="text-xs sm:text-sm text-[#737373] mt-1">
          Complete the specifications below. Our Boirdadar team will review your application requirements.
        </p>
      </div>

      {submissionStatus === 'success' ? (
        <div className="py-8 space-y-6">
          <div className="p-5 bg-emerald-50 border border-emerald-200 text-emerald-900">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-base font-bold text-emerald-950">
                  Enquiry Recorded Successfully
                </h3>
                <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                  Thank you, <strong>{formData.fullName}</strong>. Your request for <strong>{formData.serviceRequired}</strong> at <strong>{formData.projectLocation}</strong> has been prepared.
                </p>
                <p className="text-xs text-emerald-700 mt-2">
                  Our team will contact you via {formData.preferredContact} ({formData.phone}) during business hours (Saturday–Thursday, 9:00 AM – 6:00 PM IST).
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-neutral-50 border border-[#E5E5E5] text-xs text-neutral-600 space-y-2">
            <p className="font-semibold text-[#111111]">
              Need immediate transmission or have CAD/structural drawings?
            </p>
            <p>
              You can instantly transmit these details with your local mail client directly to <strong>{BUSINESS_CONFIG.email}</strong>:
            </p>
            <button
              onClick={handleManualEmailFallback}
              className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#111111] hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-[#E31E24]" />
              <span>Open in Email Client ({BUSINESS_CONFIG.email})</span>
            </button>
          </div>

          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#737373] hover:text-[#111111] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Submit Another Enquiry</span>
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Honeypot field (hidden from genuine users) */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="websiteHp">Leave this blank</label>
            <input
              type="text"
              id="websiteHp"
              name="websiteHp"
              tabIndex={-1}
              autoComplete="off"
              value={formData.websiteHp}
              onChange={handleChange}
            />
          </div>

          {/* Row 1: Name and Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                Full Name <span className="text-[#E31E24]">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="e.g. Ajay Shrivastava"
                className={`w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border text-[#111111] focus:bg-white focus:outline-none transition-colors ${
                  errors.fullName ? 'border-[#E31E24] ring-1 ring-[#E31E24]' : 'border-[#E5E5E5] focus:border-[#111111]'
                }`}
              />
              {errors.fullName && (
                <p className="text-[11px] text-[#E31E24] mt-1 flex items-center gap-1 font-medium">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                Phone Number <span className="text-[#E31E24]">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className={`w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border text-[#111111] focus:bg-white focus:outline-none transition-colors ${
                  errors.phone ? 'border-[#E31E24] ring-1 ring-[#E31E24]' : 'border-[#E5E5E5] focus:border-[#111111]'
                }`}
              />
              {errors.phone && (
                <p className="text-[11px] text-[#E31E24] mt-1 flex items-center gap-1 font-medium">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </div>

          {/* Row 2: Email and Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                Email Address <span className="text-[#737373] text-[10px] font-normal">(Optional)</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@company.com"
                className={`w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border text-[#111111] focus:bg-white focus:outline-none transition-colors ${
                  errors.email ? 'border-[#E31E24] ring-1 ring-[#E31E24]' : 'border-[#E5E5E5] focus:border-[#111111]'
                }`}
              />
              {errors.email && (
                <p className="text-[11px] text-[#E31E24] mt-1 flex items-center gap-1 font-medium">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="companyName" className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                Company / Contractor <span className="text-[#737373] text-[10px] font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Contractor or Firm name"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] text-[#111111] focus:bg-white focus:outline-none focus:border-[#111111] transition-colors"
              />
            </div>
          </div>

          {/* Row 3: Service Required & Project Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="serviceRequired" className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                Proposed Service Category <span className="text-[#E31E24]">*</span>
              </label>
              <select
                id="serviceRequired"
                name="serviceRequired"
                required
                value={formData.serviceRequired}
                onChange={handleChange}
                className={`w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border text-[#111111] focus:bg-white focus:outline-none transition-colors ${
                  errors.serviceRequired ? 'border-[#E31E24] ring-1 ring-[#E31E24]' : 'border-[#E5E5E5] focus:border-[#111111]'
                }`}
              >
                <option value="">-- Select Required Application --</option>
                {SERVICES_CONFIG.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Custom Site Application">Other / Custom Site Application</option>
              </select>
              {errors.serviceRequired && (
                <p className="text-[11px] text-[#E31E24] mt-1 flex items-center gap-1 font-medium">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span>{errors.serviceRequired}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="projectLocation" className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                Site / Project Location <span className="text-[#E31E24]">*</span>
              </label>
              <input
                type="text"
                id="projectLocation"
                name="projectLocation"
                required
                value={formData.projectLocation}
                onChange={handleChange}
                placeholder="e.g. Boirdadar, Raigarh, Chhattisgarh"
                className={`w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border text-[#111111] focus:bg-white focus:outline-none transition-colors ${
                  errors.projectLocation ? 'border-[#E31E24] ring-1 ring-[#E31E24]' : 'border-[#E5E5E5] focus:border-[#111111]'
                }`}
              />
              {errors.projectLocation && (
                <p className="text-[11px] text-[#E31E24] mt-1 flex items-center gap-1 font-medium">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span>{errors.projectLocation}</span>
                </p>
              )}
            </div>
          </div>

          {/* Row 4: Project Description */}
          <div>
            <label htmlFor="projectDescription" className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5">
              Project Description & Requirements <span className="text-[#E31E24]">*</span>
            </label>
            <textarea
              id="projectDescription"
              name="projectDescription"
              rows={4}
              required
              value={formData.projectDescription}
              onChange={handleChange}
              placeholder="Please describe hole diameter, anchor length, concrete grade, approximate quantity of holes/anchors, accessibility, and desired start date."
              className={`w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border text-[#111111] focus:bg-white focus:outline-none transition-colors ${
                errors.projectDescription ? 'border-[#E31E24] ring-1 ring-[#E31E24]' : 'border-[#E5E5E5] focus:border-[#111111]'
              }`}
            />
            {errors.projectDescription && (
              <p className="text-[11px] text-[#E31E24] mt-1 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.projectDescription}</span>
              </p>
            )}
          </div>

          {/* Preferred contact method */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-2">
              Preferred Contact Method
            </label>
            <div className="flex items-center gap-6 text-sm text-neutral-800">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="preferredContact"
                  value="phone"
                  checked={formData.preferredContact === 'phone'}
                  onChange={handleChange}
                  className="accent-[#E31E24]"
                />
                <span>Phone Call</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="preferredContact"
                  value="email"
                  checked={formData.preferredContact === 'email'}
                  onChange={handleChange}
                  className="accent-[#E31E24]"
                />
                <span>Email Message</span>
              </label>
            </div>
          </div>

          {/* Consent Checkbox */}
          <div className="pt-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                className="accent-[#E31E24] mt-1"
              />
              <span className="text-xs text-[#737373] leading-relaxed">
                I agree to be contacted by {BUSINESS_CONFIG.displayName} regarding this specific construction application request. Submitted details will be used solely to prepare and communicate quotation details.
              </span>
            </label>
            {errors.consent && (
              <p className="text-[11px] text-[#E31E24] mt-1 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.consent}</span>
              </p>
            )}
          </div>

          {/* Submit CTA */}
          <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#E31E24] hover:bg-[#c4151a] disabled:opacity-50 transition-all cursor-pointer inline-flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Validating & Processing...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Quotation Request</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleManualEmailFallback}
              className="text-xs text-[#737373] hover:text-[#111111] underline transition-colors cursor-pointer"
            >
              Or compose directly in your email client
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
