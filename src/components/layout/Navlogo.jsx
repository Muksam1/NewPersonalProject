export default function NavLogo({ name = "MUKSAM" }) {
  return (
    <div className="flex-shrink-0 px-4">
      <a href="#" className="theme-brand-text text-xl font-bold">
        {name.split('').map((char, index) => (
          <span
            key={index}
            className="theme-logo-char px-1 rounded-full animate-[ping_2s_linear_infinite]"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {char}
          </span>
        ))}
      </a>
    </div>
  );
}