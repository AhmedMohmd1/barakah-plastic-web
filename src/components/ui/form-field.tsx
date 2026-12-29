import React from 'react';
import { Input } from './input';
import { Textarea } from './textarea';
import { Label } from './label';
import { ValidationError } from '@/utils/validation';
import { useLocale } from '@/i18n/useLocale';

interface FormFieldProps {
  type: 'text' | 'email' | 'tel' | 'textarea';
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  errors?: ValidationError;
  className?: string;
  rows?: number;
  /** Defaults to the page's direction. */
  dir?: 'rtl' | 'ltr';
  disabled?: boolean;
  /** Prefix for the DOM id. Required whenever two forms with the same field
   *  names can be on the page at once (e.g. the quote modal over the Contact form). */
  idPrefix?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
}

export const FormField: React.FC<FormFieldProps> = ({
  type,
  name,
  label,
  value,
  onChange,
  placeholder,
  required = false,
  errors,
  className = '',
  rows = 3,
  dir,
  disabled = false,
  idPrefix = '',
  autoComplete,
  inputMode,
}) => {
  const { t, dir: pageDir } = useLocale();
  const hasError = Boolean(errors && errors[name]);
  const errorMessage = hasError && errors ? errors[name] : undefined;
  const id = `${idPrefix}${name}`;
  const errorId = `${id}-error`;

  const baseClassName = `modern-input ${hasError ? 'border-destructive' : ''} ${className}`;

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="block">
        {label}
        {required && <span className="text-destructive" aria-hidden="true"> *</span>}
      </Label>

      {type === 'textarea' ? (
        <Textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={rows}
          className={`${baseClassName} resize-none`}
          dir={dir ?? pageDir}
          disabled={disabled}
          required={required}
          aria-invalid={hasError ? true : undefined}
          aria-describedby={hasError ? errorId : undefined}
        />
      ) : (
        <Input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={baseClassName}
          dir={dir ?? pageDir}
          disabled={disabled}
          required={required}
          autoComplete={autoComplete}
          inputMode={inputMode}
          aria-invalid={hasError ? true : undefined}
          aria-describedby={hasError ? errorId : undefined}
        />
      )}

      {errorMessage && (
        <p id={errorId} className="text-sm text-destructive" role="alert">{t(errorMessage)}</p>
      )}
    </div>
  );
};
