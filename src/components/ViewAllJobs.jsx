
import React from 'react';
import { Link } from "react-router-dom";

const ViewAllJobs = () => {
  return (
    <section className="bg-slate-950 pb-20 px-6">
      <div className="max-w-7xl mx-auto flex justify-center">
        <Link
          to="/jobs"
          className="group relative block sm:inline-flex w-full sm:w-auto items-center justify-center px-6 sm:px-12 py-3 sm:py-4 font-bold text-white transition-all duration-300 bg-slate-900 border border-slate-700 rounded-2xl hover:border-cyan-500/50 hover:bg-slate-800 shadow-xl hover:shadow-cyan-900/20 text-center"
        >
          <span className="relative flex items-center gap-2">
            View All Opportunities
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>

          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-md bg-cyan-500/10 -z-10" />
        </Link>
      </div>
    </section>
  );
}

export default ViewAllJobs;