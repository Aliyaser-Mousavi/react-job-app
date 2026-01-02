
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AddJobPage = ({ addJobSubmit }) => {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Full-Time");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [salary, setSalary] = useState("Under $50K");
  const [companyName, setCompanyName] = useState("");
  const [companyDescription, setCompanyDescription] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const navigate = useNavigate();

  const submitForm = (e) => {
    e.preventDefault();
    const newJob = {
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
    if (addJobSubmit) {
      addJobSubmit(newJob);
    }
    toast.success("Job added Successfully");
    return navigate("/jobs");
  };

  const inputStyle = "w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all";
  const labelStyle = "block text-slate-300 font-semibold mb-2 ml-1 text-xs sm:text-sm uppercase tracking-wider";

  return (
    <section className="bg-slate-950 min-h-screen py-10 sm:py-16 px-4">
      <div className="container m-auto max-w-2xl">
        <div className="bg-slate-900/50 border border-slate-800 p-6 sm:p-8 md:p-12 shadow-2xl rounded-3xl backdrop-blur-sm">
          <form onSubmit={submitForm}>
            <h2 className="text-3xl sm:text-4xl text-center font-black text-white mb-8 sm:mb-10 tracking-tight">
              Post New <span className="text-cyan-500">Job</span>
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
                  placeholder="What are the expectations and requirements?"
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
                    placeholder="City, State or Remote"
                    required
                  />
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-800">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <span className="w-2 h-8 bg-cyan-500 rounded-full inline-block"></span>
                  Company Info
                </h3>

                <div className="space-y-6">
                  <div>
                    <label htmlFor="company" className={labelStyle}>Company Name</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className={inputStyle}
                      placeholder="Your Company Name"
                    />
                  </div>

                  <div>
                    <label htmlFor="company_description" className={labelStyle}>About Company</label>
                    <textarea
                      id="company_description"
                      name="company_description"
                      value={companyDescription}
                      onChange={(e) => setCompanyDescription(e.target.value)}
                      className={inputStyle}
                      rows={4}
                      placeholder="What does your company do?"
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
                        placeholder="Email for applicants"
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
                        placeholder="Optional phone number"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-10">
                <button
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black py-4 px-6 rounded-2xl transition-all duration-300 shadow-lg shadow-cyan-900/20 transform hover:-translate-y-1 active:scale-95"
                  type="submit"
                >
                  Publish Job Posting
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AddJobPage;