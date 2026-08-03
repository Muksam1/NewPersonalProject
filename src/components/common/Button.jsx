import React from 'react';

export default function Button({
  children,
  href,
  onClick,
  type = 'button',
  className = '',
  target,
  rel,
  ...props
}) {
  // Base styling for consistency across links and buttons
  const baseStyles =
    'inline-flex items-center justify-center py-2.5 px-5 bg-purple-700 hover:bg-purple-600 text-white font-bold text-sm rounded-lg shadow-md transition-colors cursor-pointer select-none';

  const combinedStyles = `${baseStyles} ${className}`.trim();

  // If an 'href' is passed, render an anchor tag
  if (href) {
    return (
      <a
        href={href}
        className={combinedStyles}
        target={target}
        rel={rel}
        {...props}
      >
        {children}
      </a>
    );
  }

  // Otherwise, render a standard HTML button
  return (
    <button
      type={type}
      onClick={onClick}
      className={combinedStyles}
      {...props}
    >
      {children}
    </button>
  );
}