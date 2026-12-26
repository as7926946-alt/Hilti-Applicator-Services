import React, { useState, useEffect } from 'react';
import { Clock, AlertCircle } from 'lucide-react';
import { checkBusinessHoursStatus, BusinessHoursStatus } from '../../utils/hours';
import { BUSINESS_CONFIG } from '../../config/business';

interface BusinessHoursProps {
  compact?: boolean;
  showCurrentStatus?: boolean;
}

export const BusinessHours: React.FC<BusinessHoursProps> = ({
  compact = false,
  showCurrentStatus = true
}) => {
  const [status, setStatus] = useState<BusinessHoursStatus>(checkBusinessHoursStatus());

  useEffect(() => {
    // Refresh status every 60 seconds
    const interval = setInterval(() => {
      setStatus(checkBusinessHoursStatus());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const daysList = [
    { name: "Saturday", hours: BUSINESS_CONFIG.schedule.formattedHours, isClosed: false },
    { name: "Sunday", hours: BUSINESS_CONFIG.schedule.formattedHours, isClosed: false },
    { name: "Monday", hours: BUSINESS_CONFIG.schedule.formattedHours, isClosed: false },
    { name: "Tuesday", hours: BUSINESS_CONFIG.schedule.formattedHours, isClosed: false },
    { name: "Wednesday", hours: BUSINESS_CONFIG.schedule.formattedHours, isClosed: false },
    { name: "Thursday", hours: BUSINESS_CONFIG.schedule.formattedHours, isClosed: false },
    { name: "Friday", hours: "Closed", isClosed: true }
  ];

  if (compact) {
    return (
      <div className="text-sm">
        <div className="flex items-center gap-2 font-medium text-white mb-1">
          <Clock className="w-4 h-4 text-[#E31E24]" />
          <span>Working Schedule</span>
        </div>
        <p className="text-neutral-400 text-xs leading-relaxed">
          Sat – Thu: 9:00 AM – 6:00 PM IST
        </p>
        <p className="text-red-400 text-xs font-medium">
          Friday: Closed
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#E5E5E5] p-6 rounded-none">
      <div className="flex items-center justify-between pb-4 border-b border-[#E5E5E5]">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#E31E24]" />
          <h3 className="text-base font-bold text-[#111111] tracking-tight">
            Operating Schedule (IST)
          </h3>
        </div>
        <span className="text-xs text-[#737373]">
          Asia/Kolkata
        </span>
      </div>

      {showCurrentStatus && (
        <div className="my-4 p-3 bg-[#F5F5F5] border border-[#E5E5E5]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className={`inline-block w-2.5 h-2.5 ${status.isOpen ? 'bg-emerald-600' : 'bg-[#E31E24]'}`} />
                <span className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                  {status.statusLabel}
                </span>
              </div>
              <p className="text-xs text-[#737373] mt-1">
                {status.subLabel} · Current time: {status.currentTimeString}
              </p>
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-[#E5E5E5] flex items-start gap-1.5 text-[11px] text-[#737373]">
            <AlertCircle className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5" />
            <span>
              Note: Scheduled hours reflect standard consultation times. Site technician availability is confirmed upon project review.
            </span>
          </div>
        </div>
      )}

      <div className="space-y-2 mt-4">
        {daysList.map((item) => {
          const isToday = status.currentDayName.toLowerCase() === item.name.toLowerCase();
          return (
            <div
              key={item.name}
              className={`flex items-center justify-between py-1.5 px-2 text-sm border-b border-neutral-100 last:border-b-0 ${
                isToday ? 'bg-red-50/50 font-semibold text-[#111111]' : 'text-neutral-700'
              }`}
            >
              <span className="flex items-center gap-2">
                {item.name}
                {isToday && (
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#E31E24]">
                    (Today)
                  </span>
                )}
              </span>
              <span className={item.isClosed ? 'font-bold text-[#E31E24]' : 'text-[#202020]'}>
                {item.hours}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
