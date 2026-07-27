export default function StatItem({ value, label }) {
  return (
    <div className="flex flex-col gap-1">
      <h4 className="text-xl sm:text-3xl font-bold">{value}</h4>
      <p className="theme-text-muted text-sm sm:text-base">{label}</p>
    </div>
  );
}
