
import React from 'react';
import Card from './Card';
import { Link } from "react-router-dom";

const HomeCards = () => {
  return (
    <section className="py-12 bg-slate-950">
      <div className="container-xl lg:container m-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <Card bg="bg-slate-900 border border-slate-800 shadow-2xl transition-all duration-300 hover:border-cyan-500/50 group">
            <h2 className="text-2xl font-black text-white tracking-tight uppercase">
              For Developers
            </h2>
            <p className="mt-4 mb-6 text-slate-400 leading-relaxed font-light">
              Browse our premium React opportunities and start your next career chapter today.
            </p>
            <Link
              to="/jobs"
              className="block sm:inline-block w-full sm:w-auto bg-cyan-600 text-white font-bold rounded-xl px-6 sm:px-8 py-3 transition-all duration-300 hover:bg-cyan-500 hover:shadow-[0_0_20px_rgba(8,145,178,0.4)] transform group-hover:-translate-y-1 text-center"
            >
              Browse Jobs
            </Link>
          </Card>

          <Card bg="bg-slate-900 border border-slate-800 shadow-2xl transition-all duration-300 hover:border-indigo-500/50 group">
            <h2 className="text-2xl font-black text-white tracking-tight uppercase">
              For Employers
            </h2>
            <p className="mt-4 mb-6 text-slate-400 leading-relaxed font-light">
              List your job to find the industry's most talented React developers for your team.
            </p>
            <Link
              to="/add-job"
              className="block sm:inline-block w-full sm:w-auto bg-indigo-600 text-white font-bold rounded-xl px-6 sm:px-8 py-3 transition-all duration-300 hover:bg-indigo-500 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] transform group-hover:-translate-y-1 text-center"
            >
              Add Job
            </Link>
          </Card>

        </div>
      </div>
    </section>
  );
}

export default HomeCards;