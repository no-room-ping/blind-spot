export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand-logo${compact ? ' compact' : ''}`}>
      <svg className="brand-symbol" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path d="M9 3h26a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H24l-10 7v-7H9a6 6 0 0 1-6-6V9a6 6 0 0 1 6-6Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M22 29C20 27.5 12 22 12 16.5 12 13 14.5 10.5 18 10.5c1.8 0 3.4.8 4.5 2.2 1.1-1.4 2.7-2.2 4.5-2.2 3.5 0 6 2.5 6 6 0 5.5-8 11-10 12.5Z" className="brand-heart" />
      </svg>
      <span className="brand-name">Blind Spot</span>
    </span>
  );
}
