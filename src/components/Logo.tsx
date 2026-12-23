import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="kc-logo-bg" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="kc-logo-prism" x1="13" y1="10" x2="26" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="9" fill="url(#kc-logo-bg)" />
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="8"
          stroke="white"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <path
          d="M14.2 10.6C13.3 10.05 12.15 10.7 12.15 11.75V24.25C12.15 25.3 13.3 25.95 14.2 25.4L24.6 19.15C25.47 18.63 25.47 17.37 24.6 16.85L14.2 10.6Z"
          fill="url(#kc-logo-prism)"
        />
        <path
          d="M12.15 18L20.5 13L17.4 18L20.5 23L12.15 18Z"
          fill="#0F172A"
          fillOpacity="0.18"
        />
      </svg>
      <span className="font-display text-[1.15rem] font-bold tracking-[-0.025em] text-slate-900 dark:text-white leading-none">
        Khyali<span className="text-blue-600 dark:text-sky-400">Clip</span>
      </span>
    </span>
  );
};
