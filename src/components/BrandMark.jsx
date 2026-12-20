export default function BrandMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bm-grad" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5b9bff" />
          <stop offset="1" stopColor="#2a63e8" />
        </linearGradient>
      </defs>
      <rect width="34" height="34" rx="9" fill="url(#bm-grad)" />
      <path d="M9.5 24.5 17 7.5l7.5 17" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.8 19.6h8.4" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
