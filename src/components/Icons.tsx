export const Sun = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <circle cx="12" cy="12" r="5" fill="currentColor"/>
    <g stroke="currentColor" strokeWidth="1.5">
      <path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/>
    </g>
  </svg>
);
export const Cloud = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 32" aria-hidden="true" {...props}>
    <path d="M20 20c-6 0-10-3-10-7s3-7 8-7c2 0 4 1 5 2 2-3 5-5 9-5 6 0 11 5 11 11 4 0 7 3 7 6s-3 5-7 5H20z" fill="currentColor"/>
  </svg>
);