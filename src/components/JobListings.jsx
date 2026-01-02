
import React from 'react';
import { useState, useEffect } from 'react';
import JobListing from './JobListing';
import Spinner from './Spinner';

const JobListings = ({ isHome = false }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      const apiUrl = isHome ? "/api/jobs?_limit=3" : "/api/jobs"
      try {
        const res = await fetch(apiUrl)
        if (!res.ok) {
          throw new Error("Failed to fetch jobs");
        }
        const data = await res.json();
        setJobs(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchJobs();
  }, [isHome])

  return (
    <section className="bg-slate-950 px-4 py-20 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container-xl lg:container m-auto relative z-10">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight uppercase">
            {isHome ? "Recent Opportunities" : "Browse All Positions"}
          </h2>
          <div className="h-1 w-20 bg-cyan-500 rounded-full" />
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Spinner loading={loading} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {error ? (
              <div className="col-span-full bg-red-500/10 border border-red-500/20 p-6 rounded-2xl text-center">
                <p className="text-red-400 font-medium">{error}</p>
              </div>
            ) : (
              jobs.map((job) => (
                <JobListing key={job.id} job={job} />
              ))
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default JobListings;