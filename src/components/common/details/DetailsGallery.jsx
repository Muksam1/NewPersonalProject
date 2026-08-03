export default function DetailsGallery({ title, description, images = [] }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold">{title}</h2>
      {description ? <p className="theme-text-muted mt-2 max-w-2xl">{description}</p> : null}
      <div className="mt-5 grid grid-cols-2 md:grid-cols-3 gap-5">
        {images.map((image) => (
          <div key={image.src} className="overflow-hidden rounded-lg aspect-square">
            <img className="h-full w-full object-cover" src={image.src} alt={image.alt} />
          </div>
        ))}
      </div>
    </div>
  );
}