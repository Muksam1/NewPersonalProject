export default function DetailsFacts({ title = 'Quick facts', facts = [] }) {
  return (
    <div className="theme-panel p-6 md:p-7">
      <h2 className="text-xl font-semibold">{title}</h2>
      <dl className="mt-5 grid grid-cols-1 gap-4">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="flex items-start justify-between gap-4 border-b border-black/5 pb-3 last:border-b-0 last:pb-0"
          >
            <dt className="text-sm text-gray-500">{fact.label}</dt>
            <dd className="text-sm font-medium text-right text-gray-900">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}