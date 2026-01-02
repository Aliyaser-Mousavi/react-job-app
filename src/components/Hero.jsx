
import React from 'react';
import { Link } from 'react-router-dom';
const Hero = ({
  title = "Become a React Dev",
  subTitle = "Find the React job that fits your skills and needs"
}) => {
  return (
    <section className="relative bg-slate-950 py-20 sm:py-28 md:py-32 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-[25%] -left-[5%] w-[90%] sm:w-[70%] h-[60%] sm:h-[70%] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[25%] -right-[5%] w-[80%] sm:w-[60%] h-[50%] sm:h-[60%] bg-indigo-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-cyan-500/10 text-cyan-400 ring-1 ring-inset ring-cyan-500/20 mb-4 animate-fade-in">
            Expert React Opportunities
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight">
            {title.split(' ').map((word, i) => (
              <span key={i} className={word.toLowerCase() === 'react' ? 'text-cyan-500' : ''}>
                {word}{' '}
              </span>
            ))}
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg md:text-xl text-slate-400 leading-relaxed font-light">
            {subTitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full max-w-xs sm:max-w-none">
            <Link to="/jobs" className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-cyan-900/20 transform hover:-translate-y-1 text-center">Browse All Jobs</Link>
            <Link to="/add-job" className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-slate-900 text-white border border-slate-700 hover:border-slate-500 rounded-xl font-bold transition-all transform hover:-translate-y-1 text-center">For Companies</Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
    </section>
  );
};

export default Hero;