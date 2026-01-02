
import React from 'react';
import { Link } from "react-router-dom";
import { FaExclamationTriangle } from 'react-icons/fa';

const NotFoundPage = () => {
  return (
    <section className="bg-slate-950 min-h-screen flex flex-col justify-center items-center px-6">
      <div className="relative">
        {/* Animated Glow Effect */}
        <div className="absolute inset-0 bg-rose-500/20 blur-[100px] rounded-full animate-pulse" />

        <FaExclamationTriangle className="text-rose-500 text-8xl mb-8 relative z-10" />
      </div>

      <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white mb-4 tracking-tighter relative z-10">
        404
      </h1>

      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-300 mb-6">
        Page Not Found
      </h2>

      <p className="text-slate-500 text-base sm:text-lg mb-8 max-w-md text-center">
        The link you followed might be broken, or the page may have been removed.
      </p>

      <Link
        to="/"
        className="group relative block sm:inline-flex w-full sm:w-auto items-center justify-center px-6 sm:px-10 py-3 sm:py-4 font-bold text-white transition-all duration-300 bg-cyan-600 rounded-2xl hover:bg-cyan-500 shadow-lg shadow-cyan-900/30 transform hover:-translate-y-1 text-center"
      >
        <span className="flex items-center gap-2">
          Return to Safety
          <svg
            className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1 order-first"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </span>
      </Link>
    </section>
  );
}

export default NotFoundPage;