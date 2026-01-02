
import React from 'react';
import { useLoaderData, useNavigate, Link } from 'react-router-dom';
import { FaArrowLeft, FaEnvelope, FaPhone } from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';
import { toast } from 'react-toastify';

const JobPage = ({ deleteJob }) => {
  const navigate = useNavigate();
  const job = useLoaderData();

  const onDeleteClick = (jobId) => {
    const confirm = window.confirm("Are you sure you want to delete this listing?");
    if (!confirm) return;
    deleteJob(jobId);
    toast.success("Job deleted Successfully");
    navigate('/jobs');
  };

  return (
    <div className="bg-slate-950 min-h-screen pb-20">
      {/* Back Button Section */}
      <section className="py-8">
        <div className="container m-auto px-6">
          <Link
            to="/jobs"
            className="text-cyan-500 hover:text-cyan-400 flex items-center font-semibold transition-colors group"
          >
            <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Job Listings
          </Link>
        </div>
      </section>

      {/* Main Content Section */}
      <section>
        <div className="container m-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            <main className="md:col-span-2">
              {/* Job Header Card */}
              <div className="bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl text-center md:text-left">
                <span className="inline-block px-3 py-1 sm:px-4 sm:py-1 bg-cyan-500/10 text-cyan-400 text-sm font-bold rounded-full border border-cyan-500/20 mb-4 uppercase tracking-widest">
                  {job.type}
                </span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
                  {job.title}
                </h1>
                <div className="flex items-center justify-center md:justify-start text-slate-400 font-medium">
                  <FaLocationDot className="text-rose-500 mr-2 text-lg" />
                  <p className="text-base sm:text-lg">{job.location}</p>
                </div>
              </div>

              {/* Job Description Card */}
              <div className="bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl mt-8">
                <h3 className="text-cyan-400 text-lg sm:text-xl font-black mb-6 flex items-center uppercase tracking-wider">
                  <span className="w-2 h-6 bg-cyan-500 rounded-full mr-3"></span>
                  Job Description
                </h3>
                <p className="text-slate-300 leading-relaxed text-base sm:text-lg mb-8">
                  {job.description}
                </p>

                <h3 className="text-cyan-400 text-lg sm:text-xl font-black mb-4 uppercase tracking-wider">
                  Salary Range
                </h3>
                <div className="inline-block bg-emerald-500/10 border border-emerald-500/20 px-4 sm:px-6 py-2 rounded-2xl">
                  <p className="text-emerald-400 text-xl sm:text-2xl font-mono font-bold">
                    {job.salary} <span className="text-xs sm:text-sm font-sans text-slate-500 uppercase">/ Year</span>
                  </p>
                </div>
              </div>
            </main>

            {/* Sidebar Section */}
            <aside className="md:col-span-1 space-y-8">
              {/* Company Info Card */}
              <div className="bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl">
                <h3 className="text-white text-lg sm:text-xl font-black mb-6 uppercase tracking-tighter">Company Profile</h3>
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">{job.company.name}</h2>
                <p className="text-slate-400 leading-relaxed mb-6 text-sm sm:text-base">
                  {job.company.description}
                </p>
                <hr className="border-slate-800 mb-6" />

                <div className="space-y-4">
                  <div>
                    <h4 className="text-slate-500 text-xs sm:text-sm font-bold uppercase mb-2">Contact Email</h4>
                    <div className="flex items-center bg-slate-950 p-3 rounded-xl border border-slate-800 text-cyan-400 break-all font-medium">
                      <FaEnvelope className="mr-3 shrink-0" />
                      {job.company.contactEmail}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-slate-500 text-xs sm:text-sm font-bold uppercase mb-2">Contact Phone</h4>
                    <div className="flex items-center bg-slate-950 p-3 rounded-xl border border-slate-800 text-slate-300 font-medium">
                      <FaPhone className="mr-3 shrink-0" />
                      {job.company.contactPhone}
                    </div>
                  </div>
                </div>
              </div>

              {/* Manage Section Card */}
              <div className="bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl">
                <h3 className="text-white text-lg sm:text-xl font-black mb-6 uppercase tracking-tighter">Manage Listing</h3>
                <div className="flex flex-col gap-4">
                  <Link
                    to={`/edit-job/${job.id}`}
                    className="w-full sm:w-auto bg-cyan-600 hover:bg-cyan-500 text-white text-center font-bold py-3 sm:py-4 rounded-2xl transition-all shadow-lg shadow-cyan-900/20 transform hover:-translate-y-1"
                  >
                    Edit Job
                  </Link>
                  <button
                    onClick={() => onDeleteClick(job.id)}
                    className="w-full sm:w-auto bg-slate-800 hover:bg-rose-600 text-rose-500 hover:text-white font-bold py-3 sm:py-4 rounded-2xl transition-all border border-rose-500/30 hover:border-rose-600 cursor-pointer transform hover:-translate-y-1"
                  >
                    Delete Job
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

const jobLoader = async ({ params }) => {
  const res = await fetch(`/api/jobs/${params.id}`);
  const data = await res.json();
  return data;
};
// eslint-disable-next-line react-refresh/only-export-components
export { JobPage as default, jobLoader };