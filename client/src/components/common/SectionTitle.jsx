export default function SectionTitle({
  headingId,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignmentClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`${alignmentClass} ${className}`}>
      {eyebrow ? (
        <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted mb-3">
          {eyebrow}
        </span>
      ) : null}
      <h2
        id={headingId}
        className="text-[26px] sm:text-[30px] font-semibold tracking-tight text-ink leading-tight"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-1.5 text-[14px] sm:text-[15px] text-muted leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
