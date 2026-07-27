import Button from '../common/Button';
import StatItem from '../common/StatItem';

export default function HeroLeft() {
  const stats = [
    { value: "5 +", label: "Years Experience" },
    { value: "77+", label: "Projects Completed" },
    { value: "98%", label: "Faster Project Delivery" },
  ];

  return (
    <div className="w-full flex flex-col gap-6 py-10 md:py-0">
      <h1 className="xl:text-7xl lg:text-6xl md:text-5xl text-4xl font-semibold">
        Hi there, I am
      </h1>
      <h1 className="theme-accent-text xl:text-7xl lg:text-6xl md:text-5xl text-4xl font-semibold">
        Muksam Limbu!
      </h1>
      <p className="theme-text-muted sm:text-lg text-md">Learning Frontend</p>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <Button href="mailto:samuelabera87@gmail.com" className="px-6 py-2" effect="shine">
          About me
        </Button>

        {/* Updated GitHub Redirect Link */}
        <Button
          href="https://github.com/Muksam1?tab=repositories" // Replace with your actual GitHub profile or repo link
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          className="px-6 py-2 inline-block"
          effect="slide"
        >
          Latest Projects
        </Button>
      </div>

      {/* Metrics Section */}
      <div className="flex items-center sm:gap-10 gap-6">
        {stats.map((stat) => (
          <StatItem key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </div>
    </div>
  );
}