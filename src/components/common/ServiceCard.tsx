import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ServiceCategory } from '../../config/business';

interface ServiceCardProps {
  service: ServiceCategory;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <article className="group bg-white border border-[#E5E5E5] flex flex-col justify-between transition-all duration-200 hover:border-[#111111] hover:shadow-sm">
      <div>
        {/* Image Container with Fallback */}
        <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900 border-b border-[#E5E5E5]">
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
          
          {/* Unboxed Status Label - Zero Pill */}
          <div className="absolute bottom-3 left-3 text-xs font-semibold tracking-wider uppercase text-white/90 drop-shadow-sm">
            Proposed Category · On Request
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-[#111111] tracking-tight group-hover:text-[#E31E24] transition-colors">
            <Link to={`/services/${service.slug}`}>
              {service.title}
            </Link>
          </h3>
          <p className="mt-3 text-sm text-[#737373] line-clamp-3 leading-relaxed">
            {service.shortDescription}
          </p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-6 pb-6 pt-2 border-t border-neutral-100 flex items-center justify-between gap-4 mt-auto">
        <Link
          to={`/services/${service.slug}`}
          className="text-xs font-bold uppercase tracking-wider text-[#111111] hover:text-[#E31E24] inline-flex items-center gap-1 transition-colors"
        >
          <span>Learn More</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          to={`/contact?service=${service.slug}`}
          className="px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white bg-[#E31E24] hover:bg-[#c4151a] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
        >
          <span>Enquire Now</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
};
