import React from 'react';
import logo from '../assets/images/logo.png';
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = React.useState(false);

  const linkClass = ({ isActive }) =>
    isActive
      ? "relative text-cyan-400 font-semibold px-3 py-2 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-cyan-400"
      : "text-slate-300 hover:text-white px-3 py-2 transition font-medium";

  const closeMenu = () => setOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-slate-950 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[64px] sm:min-h-[72px]">

          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center gap-3 group"
            onClick={closeMenu}
          >
            <div className="p-2 bg-slate-900 rounded-xl border border-slate-700 group-hover:border-cyan-500/60">
              <img src={logo} alt="React Jobs" className="h-7 sm:h-8 w-auto" />
            </div>

            <span className="text-white font-black tracking-tight text-base sm:text-lg md:text-xl uppercase">
              React<span className="text-cyan-500">Jobs</span>
            </span>
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/jobs" className={linkClass}>Browse Jobs</NavLink>
            <NavLink
              to="/add-job"
              className={({ isActive }) =>
                isActive
                  ? "bg-cyan-600 text-white px-4 py-2 rounded-lg font-bold"
                  : "border border-cyan-500/40 text-cyan-400 px-4 py-2 rounded-lg font-bold hover:bg-cyan-500 hover:text-white transition"
              }
            >
              Post a Job
            </NavLink>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="px-4 pb-4 pt-2 space-y-2 bg-slate-950 border-t border-slate-800">
          <NavLink onClick={closeMenu} to="/" className="block px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-900">Home</NavLink>
          <NavLink onClick={closeMenu} to="/jobs" className="block px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-900">Browse Jobs</NavLink>
          <NavLink
            onClick={closeMenu}
            to="/add-job"
            className="block px-4 py-3 rounded-lg font-bold text-center bg-cyan-600 text-white"
          >
            Post a Job
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
