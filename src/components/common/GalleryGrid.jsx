export default function GalleryGrid({ images = [] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-5 pt-28 md:pt-40 pb-10">
      {images.map((image) => (
        <div key={image.src}>
          <img className="h-auto max-w-full rounded-lg" src={image.src} alt={image.alt} />
        </div>
      ))}
    </div>
  );
}
