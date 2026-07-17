'use client';

import { cn } from '@/lib/utils';

type BaseProps = {
  label: string;
  name: string;
  error?: string;
};

type TextFieldProps = BaseProps &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name' | 'className'> & {
    multiline?: false;
  };

type TextAreaProps = BaseProps &
  Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'name' | 'className'> & {
    multiline: true;
  };

const fieldStyles =
  'w-full border-b border-ivory/20 bg-transparent py-3 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none transition-colors duration-300';

export function TextField(props: TextFieldProps | TextAreaProps) {
  const { label, name, error } = props;

  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-wide2 text-ivory/50">
        {label}
      </label>
      {props.multiline ? (
        (({ label: _l, error: _e, multiline: _m, ...rest }: TextAreaProps) => (
          <textarea rows={4} {...rest} id={name} className={cn(fieldStyles, 'mt-2 resize-none')} />
        ))(props)
      ) : (
        (({ label: _l, error: _e, multiline: _m, ...rest }: TextFieldProps) => (
          <input {...rest} id={name} className={cn(fieldStyles, 'mt-2')} />
        ))(props)
      )}
      {error && <p className="mt-2 text-xs text-gold">{error}</p>}
    </div>
  );
}
