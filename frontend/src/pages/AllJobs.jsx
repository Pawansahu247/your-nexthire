import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Briefcase, MapPin, Search, SlidersHorizontal, Building2, X } from "lucide-react";

const CATEGORIES = ["Technology", "Marketing", "Finance", "Design", "Healthcare", "Education", "Sales", "Engineering"];
const JOB_TYPES = ["Full-Time", "Part-Time", "Remote", "Internship", "Contract"];

const AllJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ keyword: "", category: "", jobType: "", country: "" });
  const [showFilters, setShowFilters] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const keyword = searchParams.get("keyword") || "";
    const category = searchParams.get("category") || "";
    setFilters((f) => ({ ...f, keyword, category }));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.keyword) params.append("keyword", filters.keyword);
    if (filters.category) params.append("category", filters.category);
    if (filters.jobType) params.append("jobType", filters.jobType);
    if (filters.country) params.append("country", filters.country);

    axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/v1/job/getall?${params}`)
      .then(({ data }) => setJobs(data.jobs))
      .catch(() => setJobs([]))
      .finally(() => setLoading(false));
  }, [filters]);

  const clearFilters = () => setFilters({ keyword: "", category: "", jobType: "", country: "" });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Browse Jobs</h1>
        <p className="text-slate-500 mt-1">{jobs.length} jobs available</p>
      </div>

      {/* Search Bar */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-slate-400" size={17} />
          <input type="text" placeholder="Search by title, keyword..." value={filters.keyword}
            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-500 bg-white" />
        </div>
        <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 text-sm font-medium text-slate-700">
          <SlidersHorizontal size={16} /> Filters
        </button>
        {(filters.category || filters.jobType || filters.country) && (
          <button onClick={clearFilters} className="flex items-center gap-1 px-3 py-2.5 bg-red-50 text-red-500 rounded-xl text-sm">
            <X size={14} /> Clear
          </button>
        )}
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            className="px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500 bg-white text-sm">
            <option value="">All Categories</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select value={filters.jobType} onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
            className="px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500 bg-white text-sm">
            <option value="">All Job Types</option>
            {JOB_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
          <input type="text" placeholder="Country" value={filters.country}
            onChange={(e) => setFilters({ ...filters, country: e.target.value })}
            className="px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500 bg-white text-sm" />
        </div>
      )}

      {/* Jobs Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-100 p-5 animate-pulse">
              <div className="w-11 h-11 bg-slate-100 rounded-lg mb-3" />
              <div className="h-4 bg-slate-100 rounded mb-2 w-3/4" />
              <div className="h-3 bg-slate-100 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <Briefcase size={44} className="mx-auto mb-3 opacity-30" />
          <p className="text-lg font-medium">No jobs found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {jobs.map((job) => (
            <Link key={job._id} to={`/job/${job._id}`} className="bg-white rounded-xl border border-slate-100 p-5 hover:shadow-md hover:border-blue-100 transition-all group">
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
                <span className="flex items-center gap-1"><MapPin size={11} />{job.city}, {job.country}</span>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-100 text-xs font-semibold text-blue-600">
                {job.fixedSalary ? `₹${job.fixedSalary.toLocaleString()}/mo` : `₹${job.salaryFrom?.toLocaleString()} - ₹${job.salaryTo?.toLocaleString()}`}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllJobs;
