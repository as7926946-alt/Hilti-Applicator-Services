/**
 * Hours calculation utility for Hilti Applicator Services
 * Standard timezone: Asia/Kolkata (IST: UTC+5:30)
 * Operating schedule: Saturday – Thursday, 9:00 AM – 6:00 PM IST
 * Friday: CLOSED
 */

export interface BusinessHoursStatus {
  isOpen: boolean;
  isFriday: boolean;
  statusLabel: string;
  subLabel: string;
  currentDayName: string;
  currentTimeString: string;
}

export function getAsiaKolkataDate(): Date {
  // Compute current time in Asia/Kolkata
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  // IST is UTC + 5.5 hours
  const istOffsetMs = 5.5 * 3600000;
  return new Date(utcMs + istOffsetMs);
}

export function checkBusinessHoursStatus(): BusinessHoursStatus {
  const istDate = getAsiaKolkataDate();
  const day = istDate.getDay(); // 0 = Sunday, 1 = Monday, ..., 5 = Friday, 6 = Saturday
  const hours = istDate.getHours();
  const minutes = istDate.getMinutes();
  const currentTotalMinutes = hours * 60 + minutes;

  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];
  const currentDayName = dayNames[day];

  // Format time in 12-hour format (e.g. 10:15 AM IST)
  const hour12 = hours % 12 || 12;
  const ampm = hours >= 12 ? "PM" : "AM";
  const padMin = minutes.toString().padStart(2, "0");
  const currentTimeString = `${hour12}:${padMin} ${ampm} IST`;

  // Friday is day 5: strictly CLOSED
  if (day === 5) {
    return {
      isOpen: false,
      isFriday: true,
      statusLabel: "Scheduled Hours: Closed (Friday)",
      subLabel: "Reopens Saturday at 9:00 AM IST",
      currentDayName,
      currentTimeString
    };
  }

  // 9:00 AM = 540 minutes, 6:00 PM = 1080 minutes
  const openMinutes = 9 * 60; // 540
  const closeMinutes = 18 * 60; // 1080

  if (currentTotalMinutes >= openMinutes && currentTotalMinutes < closeMinutes) {
    return {
      isOpen: true,
      isFriday: false,
      statusLabel: "Scheduled Hours: Open Now",
      subLabel: "Open until 6:00 PM IST",
      currentDayName,
      currentTimeString
    };
  } else if (currentTotalMinutes < openMinutes) {
    return {
      isOpen: false,
      isFriday: false,
      statusLabel: "Scheduled Hours: Closed",
      subLabel: "Opens today at 9:00 AM IST",
      currentDayName,
      currentTimeString
    };
  } else {
    // Past 6:00 PM
    const nextDayIsFriday = day === 4; // Thursday evening
    return {
      isOpen: false,
      isFriday: false,
      statusLabel: "Scheduled Hours: Closed for the Day",
      subLabel: nextDayIsFriday
        ? "Friday is our scheduled weekly off; reopens Saturday at 9:00 AM IST"
        : "Reopens tomorrow at 9:00 AM IST",
      currentDayName,
      currentTimeString
    };
  }
}
