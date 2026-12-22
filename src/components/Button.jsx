import React from 'react';
import './components.css';

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const classes = [
    'v12-btn',
    `v12-btn-${variant}`,
    size === 'sm' ? 'v12-btn-sm' : '',
    fullWidth ? 'v12-btn-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
