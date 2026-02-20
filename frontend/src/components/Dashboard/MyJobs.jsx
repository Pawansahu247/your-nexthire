import React, { useEffect, useState, useContext } from "react";
import { Link, Navigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Briefcase, Trash2, MapPin, Clock, PlusCircle } from "lucide-react";
import { Context } from "../../main";

const MyJobs = () => {
  const { isAuthorized, user } = useContext(Context);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  if (!isAuthorized) return <Navigate to="/login" />;
  if (user?.role !== "Employer") return <Navigate to="/" />;

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/v1/job/getmyjobs`, { withCredentials: true })
      .then(({ data }) => setJobs(data.jobs))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this job?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/api/v1/job/delete/${id}`, { withCredentials: true });
      toast.success("Job deleted");
      setJobs(jobs.filter((j) => j._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  const toggleExpired = async (job) => {
    try {
      const { data } = await axios.put(
        `${import.meta.env.VITE_API_BASE_URL}/api/v1/job/update/${job._id}`,
        { expired: !job.expired },
        { withCredentials: true }
      );
      setJobs(jobs.map((j) => j._id === job._id ? data.job : j));
      toast.success(data.message);
    } catch { toast.error("Update failed"); }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Jobs</h1>
          <p className="text-slate-500">{jobs.length} job{jobs.length !== 1 ? "s" : ""} posted</p>
        </div>
        <Link to="/post-job" className="bg-blue-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2 text-sm">
          <PlusCircle size={16} /> Post New
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="h-24 bg-white rounded-xl animate-pulse" />)}</div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <Briefcase size={44} className="mx-auto mb-3 opacity-30" />
          <p className="font-medium">No jobs posted yet</p>
          <Link to="/post-job" className="mt-3 inline-block text-blue-600 text-sm hover:underline">Post your first job</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job._id} className="bg-white rounded-xl border border-slate-100 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-slate-900">{job.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${job.expired ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}>
                    {job.expired ? "Expired" : "Active"}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><MapPin size={11} />{job.city}</span>
                  <span className="flex items-center gap-1"><Briefcase size={11} />{job.category}</span>
                  <span className="flex items-center gap-1"><Clock size={11} />{new Date(job.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => toggleExpired(job)} className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${job.expired ? "bg-green-50 text-green-600 hover:bg-green-100" : "bg-orange-50 text-orange-600 hover:bg-orange-100"}`}>
                  {job.expired ? "Reactivate" : "Mark Expired"}
                </button>
                <button onClick={() => handleDelete(job._id)} className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyJobs;
