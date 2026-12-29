export default function FormField({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder = '',
  required = false,
  error = '',
  autoComplete,
  inputMode,
  maxLength,
  className = '',
}) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="block text-[12.5px] font-semibold text-ink"
      >
        <span>{label}</span>
        {required ? (
          <span className="ml-0.5 text-danger" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      <input
        id={id}
        name={name || id}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        className={`mt-1.5 h-11 w-full rounded-full border bg-background/60 px-4 text-[13.5px] text-ink placeholder:text-muted/75 transition-colors focus:bg-surface focus:outline-none focus:ring-2 ${
          error
            ? 'border-danger focus:border-danger focus:ring-danger/20'
            : 'border-border focus:border-primary focus:ring-primary/15'
        }`}
      />

      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 pl-2 text-[11.5px] font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
