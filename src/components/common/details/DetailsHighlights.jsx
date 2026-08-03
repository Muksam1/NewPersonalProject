export default function DetailsHighlights({ items = [] }) {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item} className="rounded-xl border border-black/5 bg-white/70 p-4">
          <p className="text-sm font-medium text-gray-800">{item}</p>
        </div>
      ))}
    </div>
  );
}