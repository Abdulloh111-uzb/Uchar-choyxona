import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface BaseProps {
  label: string;
  error?: string;
  hint?: string;
}

type InputProps = BaseProps & InputHTMLAttributes<HTMLInputElement> & { multiline?: false };
type AreaProps = BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement> & { multiline: true };

export default function Field(props: InputProps | AreaProps) {
  const { label, error, hint, multiline, ...rest } = props;
  const id = `f-${String(rest.name ?? label).replace(/\W+/g, '-')}`;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
        {hint && <span className="ml-1.5 font-normal text-muted">({hint})</span>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          rows={4}
          aria-invalid={Boolean(error)}
          className="input resize-y"
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          aria-invalid={Boolean(error)}
          className="input"
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {error && (
        <p role="alert" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
