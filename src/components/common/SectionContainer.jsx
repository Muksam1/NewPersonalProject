export default function SectionContainer({ children, className = '' }) {
  return (
    <div className={`w-[90%] md:w-[88%] mx-auto ${className}`.trim()}>
      {children}
    </div>
  );
}
