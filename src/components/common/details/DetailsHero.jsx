export default function DetailsHero({
  badge,
  title,
  description,
  image,
  imageAlt = '',
  children,
}) {
  return (
    <div className="theme-panel overflow-hidden">
      {image ? (
        <img src={image} alt={imageAlt || title} className="h-[320px] w-full object-cover" />
      ) : null}
      <div className="p-6 md:p-8">
        {badge ? <p className="theme-badge inline-flex mb-4">{badge}</p> : null}
        <h1 className="text-3xl md:text-5xl font-bold">{title}</h1>
        {description ? (
          <p className="theme-text-muted mt-4 text-base md:text-lg leading-relaxed">{description}</p>
        ) : null}
        {children}
      </div>
    </div>
  );
}