// src/components/sections/HeroRight.jsx
import { Link } from 'react-router-dom';
import photo from '../../assets/muksam.jpg';

function Badge({ position, title, to }) {
  const badgeContent = (
    <div className="flex gap-1 items-center">
      <span className="theme-badge-dot w-3 h-3 rounded-full inline-block" />
      <h3 className="font-bold">{title}</h3>
    </div>
  );

  const baseClasses = `theme-badge absolute animate-bounce px-2 py-1 rounded ${position} z-10 transition-colors`;

  // If "to" prop is provided, render React Router Link for page navigation
  if (to) {
    return (
      <Link to={to} className={baseClasses}>
        {badgeContent}
      </Link>
    );
  }

  return <div className={baseClasses}>{badgeContent}</div>;
}

export default function HeroRight() {
  return (
    <div className="xl:w-1/2 w-full flex items-center justify-center hidden lg:block">
      <div className="theme-panel relative p-2">
        <img
          src={photo}
          alt="Profile"
          className="w-80 h-80 rounded-[200px] border-4 border-green-600 object-cover shadow-lg mx-auto"
        />

        {/* Clicking this redirects to the /funny-moments page component! */}
        
          <Badge position="top-0 -left-25" title="Funny Moments" to="/funny-moments" />
        <Badge position="top-50 -left-25" title="Top 5 Moments" />
        <Badge position="top-100 -left-25" title="Secrets" />
      
        </div>
    </div>
  );
}