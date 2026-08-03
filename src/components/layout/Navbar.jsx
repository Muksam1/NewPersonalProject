// src/components/layout/Navbar.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import NavLogo from './NavLogo';
import Button from '../common/Button';

export default function Navbar() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Service', path: '/service' },
    { label: 'About', path: '/about' },
    { label: 'Trip plans', path: '/trip-plans' }, // Lowercase recommended
  ];

  return (
    <nav className="theme-nav w-full sm:w-10/12 lg:w-8/12 mx-auto relative z-10 flex items-center justify-between md:mt-10 py-4 rounded-[200px]">
      <NavLogo />

      {/* Desktop Links */}
      <ul className="theme-nav-links hidden text-lg md:flex w-1/2 items-center justify-between gap-4 py-2 cursor-pointer md:px-10">
        {navLinks.map((link, idx) => (
          <li
            key={link.label}
            className={`rounded-b ${
              idx === 0
                ? "border-b-[3px] border-green-600"
                : "hover:border-b-[3px] hover:border-green-600"
            }`}
          >
            <Link to={link.path}>{link.label}</Link>
          </li>
        ))}
      </ul>

      {/* Desktop CTA */}
      <div className="hidden md:flex justify-start pl-4 pr-2 py-1">
        <Button href="mailto:muksam2006@gmail.com" className="px-6 py-2" effect="shine">
          Hire Me
        </Button>
      </div>

      {/* Mobile Toggle Icon */}
      <button
        type="button"
        className="block md:hidden text-3xl pr-4"
        onClick={() => setIsNavOpen(!isNavOpen)}
      >
        <i className={`uil ${isNavOpen ? 'uil-multiply' : 'uil-bars'}`} />
      </button>

      {/* Mobile Menu */}
      {isNavOpen && (
        <ul className="theme-mobile-menu md:hidden sm:w-full w-[98%] mx-auto absolute top-[4rem] left-0 right-0 flex flex-col items-center gap-4 rounded-b cursor-pointer z-50">
          {navLinks.map((link) => (
            <li key={link.label} className="p-2 rounded">
              <Link to={link.path} onClick={() => setIsNavOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
          <li className="p-2 rounded">
            <Button href="mailto:muksam2006@gmail.com" className="px-6 py-2 inline-block" effect="shine">
              Hire Me
            </Button>
          </li>
        </ul>
      )}
    </nav>
  );
}