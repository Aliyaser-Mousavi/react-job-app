
import React, { useState } from 'react';
import { FaMapMarker } from "react-icons/fa";
import { Link } from "react-router-dom";

const JobListing = ({ job }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);

  let description = job.description;
  if (!showFullDescription) {
    description = description.substring(0, 90) + "...";
  }

  return (
    <div className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 shadow-xl flex flex-col h-full">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-bold rounded-full border border-cyan-500/20 uppercase tracking-wider">
            {job.type}
          </span>
          <span className="text-emerald-400 font-mono text-sm font-semibold">
            {job.salary} / Year
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
          {job.title}
        </h3>

        <div className="text-slate-400 text-sm leading-relaxed mb-4">
          {description}
          <button
            onClick={() => setShowFullDescription((prev) => !prev)}
            className="text-cyan-500 ml-2 font-medium hover:underline focus:outline-none transition-all"
          >
            {showFullDescription ? "Show Less" : "Read More"}
          </button>
        </div>
      </div>

      <div className="px-6 pb-6 mt-auto">
        <div className="pt-5 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center text-slate-400 text-sm font-medium">
            <FaMapMarker className="text-rose-500 mr-2 shrink-0" />
            <span className="truncate">{job.location}</span>
          </div>

          <Link
            to={`/jobs/${job.id}`}
            className="w-full sm:w-auto bg-slate-800 hover:bg-cyan-600 text-white px-5 py-2 rounded-xl text-center text-sm font-bold transition-all duration-300 hover:shadow-[0_0_15px_rgba(8,145,178,0.3)]"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default JobListing;