import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatEventDate(isoString: string): {
  monthShort: string;
  dayNum: string;
  weekdayShort: string;
  yearNum: string;
  dateLabel: string;
  timeLabel: string;
  fullLabel: string;
} {
  const date = new Date(isoString);
  const monthShort = new Intl.DateTimeFormat('en-US', {
    month: 'short',
  })
    .format(date)
    .toUpperCase();
  const dayNum = new Intl.DateTimeFormat('en-US', {
    day: '2-digit',
  }).format(date);
  const weekdayShort = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
  }).format(date);
  const yearNum = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
  }).format(date);

  const dateLabel = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);

  const timeLabel = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);

  return {
    monthShort,
    dayNum,
    weekdayShort,
    yearNum,
    dateLabel,
    timeLabel,
    fullLabel: `${dateLabel} · ${timeLabel}`,
  };
}

export function isEventStarted(isoString: string, now = Date.now()): boolean {
  return new Date(isoString).getTime() <= now;
}

export function toDateTimeLocalValue(isoString: string): string {
  const date = new Date(isoString);
  const offsetMs = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
}

const CATEGORY_IMAGES: Record<string, string> = {
  concert: '/images/concert.jpg',
  conference: '/images/conference.jpg',
  sports: '/images/sports.jpg',
  theatre: '/images/theatre.jpg',
};

export function getCategoryImage(category: string): string {
  return CATEGORY_IMAGES[category.trim().toLowerCase()] ?? '/images/concert.jpg';
}
