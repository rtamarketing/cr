type LionMarkProps = {
  className?: string;
  title?: string;
};

export function LionMark({ className, title = "Creative Remodeling and Design" }: LionMarkProps) {
  return (
    <svg
      role="img"
      aria-label={title}
      viewBox="0 0 64 64"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="32" cy="32" r="29" />
        <path d="M32 12c-4.6 3-7 6.6-7 10.6 0 2.4.8 4.4 2.2 5.7-3.4.4-6 1.7-7.7 3.7-2 2.4-2.7 5.7-2 9.7.6 3.6 2.4 6.6 4.9 8.7" />
        <path d="M32 12c4.6 3 7 6.6 7 10.6 0 2.4-.8 4.4-2.2 5.7 3.4.4 6 1.7 7.7 3.7 2 2.4 2.7 5.7 2 9.7-.6 3.6-2.4 6.6-4.9 8.7" />
        <path d="M22 36c2.5-1 5-1.4 7-1.4 2.5 0 5 .5 7 1.4 2.5 1 4.5 2.6 6 4.7" />
        <path d="M28 30c.7.6 1.7 1 2.6 1M36 30c-.7.6-1.7 1-2.6 1" />
        <path d="M30 35.5c.6.4 1.3.6 2 .6s1.4-.2 2-.6" />
        <path d="M26 44c1.6 1.4 3.7 2.2 6 2.2s4.4-.8 6-2.2" />
      </g>
    </svg>
  );
}

export default LionMark;
