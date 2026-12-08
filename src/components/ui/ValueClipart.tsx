"use client";

import React from "react";

export interface ValueClipartOption {
  id: string;
  label: string;
}

export const VALUE_CLIPARTS: ValueClipartOption[] = [
  { id: "integrity-scales", label: "Integrity & Fairness" },
  { id: "safety-helmet", label: "Safety & HSSE" },
  { id: "quality-medal", label: "Quality Award" },
  { id: "teamwork-unity", label: "Teamwork & Unity" },
  { id: "systems-blueprint", label: "Systems & SOPs" },
  { id: "innovation-tech", label: "Innovation & Tech" },
  { id: "service-24h", label: "24/7 Service" },
  { id: "growth-certificate", label: "Training & Growth" },
  { id: "community-care", label: "Community & Care" },
  { id: "energy-station", label: "Fuel & Energy" },
  { id: "construction-tools", label: "Engineering Tools" },
  { id: "excellence-trophy", label: "Excellence Trophy" },
];

interface ValueClipartProps {
  clipartId?: string;
  className?: string;
}

export function ValueClipart({ clipartId = "integrity-scales", className = "w-28 h-28" }: ValueClipartProps) {
  switch (clipartId) {
    case "safety-helmet":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="#FEF3C7" fillOpacity="0.22" />
          <path d="M26 70C26 48 41 32 60 32C79 32 94 48 94 70H26Z" fill="#F59E0B" />
          <path d="M52 32H68V64H52V32Z" fill="#FBBF24" />
          <rect x="20" y="68" width="80" height="10" rx="5" fill="#D97706" />
          <path d="M40 50C40 44 48 39 58 38" stroke="#FEF3C7" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M77 67C77 56 84 49 93 47C98 48 103 52 103 61C103 73 95 82 86 86C79 82 77 75 77 67Z" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M84 67L88 71L96 62" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "quality-medal":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="#EDE9FE" fillOpacity="0.2" />
          <path d="M42 66L32 98L48 90L56 102L60 72" fill="#7C3AED" />
          <path d="M78 66L88 98L72 90L64 102L60 72" fill="#6D28D9" />
          <circle cx="60" cy="48" r="26" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="3" />
          <circle cx="60" cy="48" r="19" fill="#FBBF24" />
          <path
            d="M60 34L64.2 42.5L73.6 43.9L66.8 50.5L68.4 59.8L60 55.4L51.6 59.8L53.2 50.5L46.4 43.9L55.8 42.5L60 34Z"
            fill="#FFFBEB"
          />
          <circle cx="94" cy="28" r="3" fill="#FBBF24" />
          <circle cx="26" cy="34" r="2.5" fill="#A78BFA" />
        </svg>
      );

    case "teamwork-unity":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="#DDD6FE" fillOpacity="0.2" />
          <circle cx="35" cy="46" r="10" fill="#38BDF8" />
          <path d="M18 82C18 69 26 62 35 62C44 62 52 69 52 82H18Z" fill="#0284C7" />
          <circle cx="85" cy="46" r="10" fill="#FBBF24" />
          <path d="M68 82C68 69 76 62 85 62C94 62 102 69 102 82H68Z" fill="#D97706" />
          <circle cx="60" cy="38" r="12" fill="#A78BFA" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M39 86C39 70 48 61 60 61C72 61 81 70 81 86H39Z" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M29 28C46 18 74 18 91 28" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 5" />
        </svg>
      );

    case "systems-blueprint":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="#DBEAFE" fillOpacity="0.2" />
          <rect x="30" y="24" width="60" height="74" rx="8" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          <rect x="46" y="18" width="28" height="12" rx="4" fill="#7C3AED" />
          <rect x="40" y="42" width="12" height="12" rx="3" fill="#10B981" />
          <path d="M43 48L45.5 50.5L49.5 45.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="58" y="45" width="24" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="40" y="60" width="12" height="12" rx="3" fill="#10B981" />
          <path d="M43 66L45.5 68.5L49.5 63.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="58" y="63" width="22" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="40" y="78" width="12" height="12" rx="3" fill="#7C3AED" />
          <path d="M43 84L45.5 86.5L49.5 81.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="58" y="81" width="18" height="5" rx="2.5" fill="#CBD5E1" />
        </svg>
      );

    case "innovation-tech":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="#FEF3C7" fillOpacity="0.18" />
          <path
            d="M60 22C45.6 22 34 33.6 34 48C34 57.3 38.9 65.4 46.2 70C48.3 71.3 49.5 73.6 49.8 76H70.2C70.5 73.6 71.7 71.3 73.8 70C81.1 65.4 86 57.3 86 48C86 33.6 74.4 22 60 22Z"
            fill="#FBBF24"
          />
          <rect x="49" y="79" width="22" height="7" rx="3" fill="#64748B" />
          <rect x="52" y="88" width="16" height="6" rx="3" fill="#475569" />
          <path d="M60 40L54 51H61L59 61L67 49H60L60 40Z" fill="#7C3AED" />
          <path d="M22 48H14M106 48H98M60 14V8M31 25L25 19M89 25L95 19" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case "service-24h":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="#E0E7FF" fillOpacity="0.2" />
          <circle cx="60" cy="60" r="34" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="5" />
          <circle cx="60" cy="60" r="27" fill="#F5F3FF" />
          <path d="M60 40V60L74 68" stroke="#7C3AED" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="60" cy="60" r="4" fill="#5B21B6" />
          <rect x="70" y="76" width="32" height="18" rx="9" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="86" y="88.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
            24/7
          </text>
        </svg>
      );

    case "growth-certificate":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="#EDE9FE" fillOpacity="0.2" />
          <rect x="26" y="48" width="68" height="44" rx="6" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3" />
          <rect x="36" y="60" width="32" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="36" y="70" width="24" height="5" rx="2.5" fill="#CBD5E1" />
          <circle cx="80" cy="70" r="9" fill="#F59E0B" />
          <path d="M76 78L74 90L80 86L86 90L84 78" fill="#D97706" />
          <path d="M60 18L94 33L60 48L26 33L60 18Z" fill="#5B21B6" />
          <path d="M40 39V51C40 55 49 58 60 58C71 58 80 55 80 51V39" fill="#7C3AED" />
          <path d="M90 35V52" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
          <circle cx="90" cy="54" r="3" fill="#FBBF24" />
        </svg>
      );

    case "community-care":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="#D1FAE5" fillOpacity="0.2" />
          <circle cx="60" cy="48" r="22" fill="#38BDF8" />
          <path d="M48 34C54 38 56 44 50 51C45 56 44 62 50 67" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
          <path d="M68 31C64 38 70 43 75 46C79 49 77 58 68 62" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
          <path d="M22 76C30 70 40 72 48 80H58C61 80 63 85 59 86H42" fill="#FBBF24" />
          <path d="M98 76C90 70 80 72 72 80H62C59 80 57 85 61 86H78" fill="#F59E0B" />
          <path d="M32 86H88V94C88 96 86 98 84 98H36C34 98 32 96 32 94V86Z" fill="#7C3AED" />
        </svg>
      );

    case "energy-station":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="#FEE2E2" fillOpacity="0.18" />
          <rect x="34" y="28" width="40" height="64" rx="6" fill="#7C3AED" />
          <rect x="41" y="36" width="26" height="18" rx="3" fill="#E0F2FE" />
          <path d="M54 39L49 46H54L52 51L59 44H54V39Z" fill="#F59E0B" />
          <rect x="28" y="90" width="52" height="8" rx="3" fill="#475569" />
          <path d="M74 44H83C86 44 88 46 88 49V76C88 80 84 82 80 82H74" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="83" y="38" width="9" height="14" rx="2.5" fill="#D97706" />
        </svg>
      );

    case "construction-tools":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="#E2E8F0" fillOpacity="0.2" />
          <path d="M34 86L76 44" stroke="#64748B" strokeWidth="10" strokeLinecap="round" />
          <path d="M72 34C78 28 87 29 91 35L81 40L85 45L95 40C97 46 93 53 86 56C80 58 74 55 70 50C67 45 67 39 72 34Z" fill="#94A3B8" />
          <path d="M36 32L86 82" stroke="#7C3AED" strokeWidth="10" strokeLinecap="round" />
          <rect x="24" y="26" width="22" height="14" rx="3" transform="rotate(-45 24 26)" fill="#F59E0B" />
          <circle cx="86" cy="82" r="5" fill="#DDD6FE" />
        </svg>
      );

    case "excellence-trophy":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="#FEF3C7" fillOpacity="0.2" />
          <path d="M38 30H82V50C82 64 72 74 60 74C48 74 38 64 38 50V30Z" fill="#F59E0B" />
          <path d="M38 36H26C26 50 31 56 38 56" stroke="#FBBF24" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M82 36H94C94 50 89 56 82 56" stroke="#FBBF24" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="55" y="73" width="10" height="14" fill="#D97706" />
          <rect x="42" y="86" width="36" height="9" rx="4" fill="#7C3AED" />
          <path
            d="M60 39L62.8 44.7L69.1 45.6L64.5 50L65.6 56.3L60 53.3L54.4 56.3L55.5 50L50.9 45.6L57.2 44.7L60 39Z"
            fill="#FFFBEB"
          />
        </svg>
      );

    case "integrity-scales":
    default:
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="#EDE9FE" fillOpacity="0.2" />
          <rect x="57" y="26" width="6" height="58" rx="3" fill="#7C3AED" />
          <rect x="40" y="84" width="40" height="8" rx="4" fill="#5B21B6" />
          <rect x="28" y="34" width="64" height="5" rx="2.5" fill="#F59E0B" />
          <path d="M34 39L24 62H44L34 39Z" stroke="#CBD5E1" strokeWidth="2.2" />
          <path d="M22 62C22 68 27 72 34 72C41 72 46 68 46 62H22Z" fill="#FBBF24" />
          <path d="M86 39L76 62H96L86 39Z" stroke="#CBD5E1" strokeWidth="2.2" />
          <path d="M74 62C74 68 79 72 86 72C93 72 98 68 98 62H74Z" fill="#FBBF24" />
          <circle cx="60" cy="25" r="6" fill="#F59E0B" />
        </svg>
      );
  }
}
