const VARIANT_CLASS = {
  primary: 'theme-btn-primary',
  secondary: 'theme-btn-secondary',
};

export default function Button({
  children,
  variant = 'primary',
  className = '',
  href,
  target,
  rel,
  effect = 'none',
}) {
  const buttonClassName = `relative inline-flex items-center justify-center overflow-hidden font-bold group ${VARIANT_CLASS[variant] || VARIANT_CLASS.primary} ${className}`.trim();

  return (
    <a href={href} className={buttonClassName} target={target} rel={rel}>
      {effect === 'shine' && (
        <span className="absolute top-0 left-0 h-full w-full -translate-x-full -skew-x-12 transform bg-white opacity-20 transition duration-500 group-hover:translate-x-0" />
      )}
      {effect === 'slide' && (
        <span className="absolute inset-0 -translate-x-full transform bg-green-600 transition duration-300 group-hover:translate-x-0" />
      )}
      <span className="relative z-10">{children}</span>
    </a>
  );
}
