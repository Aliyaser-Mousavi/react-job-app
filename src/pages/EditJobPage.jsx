
import React, { useState } from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router-dom';
import { toast } from "react-toastify";

const EditJobPage = ({ updateJobSubmit }) => {
  const job = useLoaderData();
  const [title, setTitle] = useState(job.title);
  const [type, setType] = useState(job.type);
  const [location, setLocation] = useState(job.location);
  const [description, setDescription] = useState(job.description);
  const [salary, setSalary] = useState(job.salary);
  const [companyName, setCompanyName] = useState(job.company.name);
  const [companyDescription, setCompanyDescription] = useState(job.company.description);
  const [contactEmail, setContactEmail] = useState(job.company.contactEmail);
  const [contactPhone, setContactPhone] = useState(job.company.contactPhone);

  const navigate = useNavigate();
  const { id } = useParams();

  const submitForm = (e) => {
    e.preventDefault();
    const updateJob = {
      id,
      title,
      type,
      location,
      description,
      salary,
      company: {
        name: companyName,
        description: companyDescription,
        contactEmail,
        contactPhone,
      },
    };
    if (updateJobSubmit) {
      updateJobSubmit(updateJob);
    }
    toast.success("Job updated Successfully");
    return navigate(`/jobs/${id}`);
  };

  const inputStyle = "w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all";
  const labelStyle = "block text-slate-300 font-semibold mb-2 ml-1 text-xs sm:text-sm uppercase tracking-wider";

  return (
    <section className="bg-slate-950 min-h-screen py-10 sm:py-16 px-4">
      <div className="container m-auto max-w-2xl">
        <div className="bg-slate-900/50 border border-slate-800 p-6 sm:p-8 md:p-12 shadow-2xl rounded-3xl backdrop-blur-sm">
          <form onSubmit={submitForm}>
            <h2 className="text-3xl sm:text-4xl text-center font-black text-white mb-8 sm:mb-10 tracking-tight">
              Update <span className="text-cyan-500">Position</span>
            </h2>

            <div className="space-y-6">
              <div>
                <label htmlFor="type" className={labelStyle}>Job Type</label>
                <select
                  id="type"
                  name="type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className={inputStyle}
                  required
                >
                  <option value="Full-Time">Full-Time</option>
                  <option value="Part-Time">Part-Time</option>
                  <option value="Remote">Remote</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              <div>
                <label className={labelStyle}>Job Listing Name</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={inputStyle}
                  placeholder="e.g. Senior React Developer"
                  required
                />
              </div>

              <div>
                <label htmlFor="description" className={labelStyle}>Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={inputStyle}
                  rows={4}
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="salary" className={labelStyle}>Salary Range</label>
                  <select
                    id="salary"
                    name="salary"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    className={inputStyle}
                    required
                  >
                    <option value="Under $50K">Under $50K</option>
                    <option value="$50K - 60K">$50K - $60K</option>
                    <option value="$60K - 70K">$60K - $70K</option>
                    <option value="$70K - 80K">$70K - $80K</option>
                    <option value="$80K - 90K">$80K - $90K</option>
                    <option value="$90K - 100K">$90K - $100K</option>
                    <option value="Over $100K">Over $100K</option>
                  </select>
                </div>

                <div>
                  <label className={labelStyle}>Location</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className={inputStyle}
                    placeholder="City, State"
                    required
                  />
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-800">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <span className="w-2 h-8 bg-cyan-500 rounded-full inline-block"></span>
                  Company Details
                </h3>

                <div className="space-y-6">
                  <div>
                    <label htmlFor="company" className={labelStyle}>Company Name</label>
                    <input
                      type="text"
                      id="company"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="company_description" className={labelStyle}>About Company</label>
                    <textarea
                      id="company_description"
                      value={companyDescription}
                      onChange={(e) => setCompanyDescription(e.target.value)}
                      className={inputStyle}
                      rows={4}
                    ></textarea>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact_email" className={labelStyle}>Contact Email</label>
                      <input
                        type="email"
                        id="contact_email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className={inputStyle}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="contact_phone" className={labelStyle}>Contact Phone</label>
                      <input
                        type="tel"
                        id="contact_phone"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className={inputStyle}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-10 flex gap-4">
                <button
                  onClick={() => navigate(-1)}
                  type="button"
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-2xl transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-[2] bg-cyan-600 hover:bg-cyan-500 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-cyan-900/20 transform hover:-translate-y-1"
                >
                  Update Job Posting
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default EditJobPage;