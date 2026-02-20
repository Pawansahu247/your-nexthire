import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Briefcase, MapPin, Clock, Search, ArrowRight, Users, Building2, Star } from "lucide-react";

const CATEGORIES = ["Technology", "Marketing", "Finance", "Design", "Healthcare", "Education", "Sales", "Engineering"];

const JobCard = ({ job }) => (
  <Link to={`/job/${job._id}`} className="bg-white rounded-xl border border-slate-100 p-5 hover:shadow-md hover:border-blue-100 transition-all group">
    <div className="flex items-start justify-between mb-3">
      <div className="w-11 h-11 bg-blue-50 rounded-lg flex items-center justify-center">
        <Building2 size={22} className="text-blue-600" />
      </div>
      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${job.jobType === "Remote" ? "bg-green-100 text-green-700" : job.jobType === "Full-Time" ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"}`}>
        {job.jobType}
      </span>
    </div>
    <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors mb-1">{job.title}</h3>
    <p className="text-sm text-slate-500 mb-3">{job.postedBy?.name}</p>
    <div className="flex items-center gap-3 text-xs text-slate-400">
      <span className="flex items-center gap-1"><MapPin size={12} />{job.city}</span>
      <span className="flex items-center gap-1"><Briefcase size={12} />{job.category}</span>
    </div>
    <div className="mt-3 pt-3 border-t border-slate-100 text-xs font-medium text-blue-600">
      {job.fixedSalary ? `₹${job.fixedSalary.toLocaleString()}/mo` : `₹${job.salaryFrom?.toLocaleString()} - ₹${job.salaryTo?.toLocaleString()}`}
    </div>
  </Link>
);

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/v1/job/getall`)
      .then(({ data }) => setJobs(data.jobs.slice(0, 6)))
      .catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
            <Star size={14} className="fill-yellow-400 text-yellow-400" /> Trusted by 10,000+ job seekers
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
            Find Your <span className="text-yellow-300">Dream Job</span> Today
          </h1>
          <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">Connect with top employers and land the career you deserve.</p>

          {/* Search */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
              <input type="text" placeholder="Search jobs, roles, skills..." value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl text-slate-800 outline-none text-sm" />
            </div>
            <Link to={`/jobs?keyword=${search}`} className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-semibold px-6 py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
              Search <ArrowRight size={18} />
            </Link>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-8 mt-10 text-sm">
            <div><div className="text-2xl font-bold">500+</div><div className="text-blue-200">Jobs Posted</div></div>
            <div><div className="text-2xl font-bold">200+</div><div className="text-blue-200">Companies</div></div>
            <div><div className="text-2xl font-bold">10K+</div><div className="text-blue-200">Job Seekers</div></div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Browse by Category</h2>
        <p className="text-slate-500 mb-6">Find jobs in your field of expertise</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CATEGORIES.map((cat) => (
            <Link key={cat} to={`/jobs?category=${cat}`} className="bg-white border border-slate-100 rounded-xl p-4 text-center hover:border-blue-200 hover:shadow-sm transition-all group">
              <Briefcase size={22} className="mx-auto mb-2 text-blue-500 group-hover:text-blue-600" />
              <span className="text-sm font-medium text-slate-700">{cat}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Jobs */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Latest Jobs</h2>
            <p className="text-slate-500 mt-1">Fresh opportunities added recently</p>
          </div>
          <Link to="/jobs" className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1">View All <ArrowRight size={14} /></Link>
        </div>
        {jobs.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <Briefcase size={40} className="mx-auto mb-3 opacity-40" />
            <p>No jobs posted yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {jobs.map((job) => <JobCard key={job._id} job={job} />)}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-3">Ready to Hire Top Talent?</h2>
          <p className="text-blue-100 mb-6">Post your job and reach thousands of qualified candidates.</p>
          <Link to="/register" className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors inline-flex items-center gap-2">
            Get Started <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
