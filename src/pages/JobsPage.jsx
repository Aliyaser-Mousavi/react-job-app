
import React from 'react'
import JobListings from "../components/JobListings"

const JobsPage = () => {
  return (
    <section className='bg-slate-950 px-4 py-12 min-h-screen'>
      <div className="container-xl lg:container m-auto">
        <JobListings />
      </div>
    </section>
  )
}

export default JobsPage