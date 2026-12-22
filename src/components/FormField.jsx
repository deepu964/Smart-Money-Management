import React from 'react';
import './components.css';

export default function FormField({
  id,
  label,
  helperText,
  error,
  rightAction,
  className = '',
  ...inputProps
}) {
  const helperId = helperText ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="v12-field">
      <label htmlFor={id} className="v12-field-label">
        {label}
      </label>
      <div className="v12-field-control">
        <input
          id={id}
          className={`v12-input ${error ? 'has-error' : ''} ${rightAction ? 'has-right-btn' : ''} ${className}`.trim()}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          {...inputProps}
        />
        {rightAction}
      </div>
      {helperText && (
        <span id={helperId} className="v12-field-helper">
          {helperText}
        </span>
      )}
      {error && (
        <span id={errorId} className="v12-field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
