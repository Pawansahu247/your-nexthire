import React, { useEffect, useState, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { MapPin, Briefcase, Clock, Building2, ArrowLeft, ArrowRight, IndianRupee } from "lucide-react";
import { Context } from "../main";

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isAuthorized, user } = useContext(Context);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/v1/job/getsinglejob/${id}`)
      .then(({ data }) => setJob(data.job))
      .catch(() => navigate("/jobs"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="max-w-4xl mx-auto px-4 py-10 animate-pulse">
      <div className="h-8 bg-slate-100 rounded w-2/3 mb-4" />
      <div className="h-4 bg-slate-100 rounded w-1/3 mb-8" />
      <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-4 bg-slate-100 rounded" />)}</div>
    </div>
  );

  if (!job) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <Link to="/jobs" className="flex items-center gap-2 text-slate-500 hover:text-blue-600 text-sm mb-6">
        <ArrowLeft size={16} /> Back to Jobs
      </Link>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
          <div className="flex items-start justify-between">
            <div>
              <span className="bg-white/20 text-sm px-3 py-1 rounded-full mb-3 inline-block">{job.category}</span>
              <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
              <p className="text-blue-100 flex items-center gap-2"><Building2 size={15} /> {job.postedBy?.name}</p>
            </div>
            <span className="bg-white/20 text-sm px-3 py-1.5 rounded-full">{job.jobType}</span>
          </div>
        </div>

        <div className="p-8">
          {/* Meta */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { icon: MapPin, label: "Location", value: `${job.city}, ${job.country}` },
              { icon: Briefcase, label: "Job Type", value: job.jobType },
              { icon: IndianRupee, label: "Salary", value: job.fixedSalary ? `₹${job.fixedSalary.toLocaleString()}/mo` : `₹${job.salaryFrom?.toLocaleString()} - ₹${job.salaryTo?.toLocaleString()}` },
              { icon: Clock, label: "Posted", value: new Date(job.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-slate-50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1"><Icon size={13} />{label}</div>
                <div className="text-sm font-semibold text-slate-800">{value}</div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-900 mb-3">Job Description</h2>
            <p className="text-slate-600 leading-relaxed whitespace-pre-line">{job.description}</p>
          </div>

          {/* Address */}
          <div className="mb-8 bg-slate-50 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-slate-700 mb-1">Full Address</h3>
            <p className="text-slate-500 text-sm">{job.location}</p>
          </div>

          {/* Apply Button */}
          <div className="flex gap-3">
            {isAuthorized && user?.role === "Job Seeker" ? (
              <Link to={`/job/${job._id}/apply`} className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2">
                Apply Now <ArrowRight size={18} />
              </Link>
            ) : !isAuthorized ? (
              <Link to="/login" className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                Login to Apply
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
