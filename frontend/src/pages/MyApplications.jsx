import React, { useEffect, useState, useContext } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { FileText, Trash2, ExternalLink, Briefcase } from "lucide-react";
import { Context } from "../main";

const MyApplications = () => {
  const { isAuthorized, user } = useContext(Context);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  if (!isAuthorized) return <Navigate to="/login" />;
  if (user?.role !== "Job Seeker") return <Navigate to="/" />;

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/v1/application/jobseeker/getall`, { withCredentials: true })
      .then(({ data }) => setApplications(data.applications))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Withdraw this application?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/api/v1/application/delete/${id}`, { withCredentials: true });
      toast.success("Application withdrawn");
      setApplications(applications.filter((a) => a._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">My Applications</h1>
        <p className="text-slate-500">{applications.length} application{applications.length !== 1 ? "s" : ""} submitted</p>
      </div>

      {loading ? (
        <div className="space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="h-24 bg-white rounded-xl animate-pulse" />)}</div>
      ) : applications.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <FileText size={44} className="mx-auto mb-3 opacity-30" />
          <p className="font-medium">No applications yet</p>
          <p className="text-sm mt-1">Browse jobs and apply today!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app._id} className="bg-white rounded-xl border border-slate-100 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 mb-1">{app.jobID?.title || "Job"}</h3>
                <div className="flex items-center gap-3 text-xs text-slate-400 mb-2">
                  <span className="flex items-center gap-1"><Briefcase size={11} />{app.jobID?.category}</span>
                  <span>{app.jobID?.city}</span>
                </div>
                <p className="text-xs text-slate-400">Applied: {new Date(app.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
              </div>
              <div className="flex items-center gap-2">
                <a href={app.resume?.url} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-blue-600 border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors">
                  <ExternalLink size={13} /> Resume
                </a>
                <button onClick={() => handleDelete(app._id)} className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyApplications;
