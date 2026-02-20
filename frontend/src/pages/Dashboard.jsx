import React, { useEffect, useState, useContext } from "react";
import { Link, Navigate } from "react-router-dom";
import axios from "axios";
import { Briefcase, Users, PlusCircle, FileText, TrendingUp } from "lucide-react";
import { Context } from "../main";

const Dashboard = () => {
  const { isAuthorized, user } = useContext(Context);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  if (!isAuthorized) return <Navigate to="/login" />;
  if (user?.role !== "Employer") return <Navigate to="/" />;

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/v1/job/getmyjobs`, { withCredentials: true })
      .then(({ data }) => setJobs(data.jobs)).catch(() => {});
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/v1/application/employer/getall`, { withCredentials: true })
      .then(({ data }) => setApplications(data.applications)).catch(() => {});
  }, []);

  const stats = [
    { label: "Jobs Posted", value: jobs.length, icon: Briefcase, color: "blue" },
    { label: "Total Applications", value: applications.length, icon: Users, color: "green" },
    { label: "Active Jobs", value: jobs.filter((j) => !j.expired).length, icon: TrendingUp, color: "purple" },
    { label: "Expired Jobs", value: jobs.filter((j) => j.expired).length, icon: FileText, color: "orange" },
  ];

  const colorMap = { blue: "bg-blue-50 text-blue-600", green: "bg-green-50 text-green-600", purple: "bg-purple-50 text-purple-600", orange: "bg-orange-50 text-orange-600" };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Employer Dashboard</h1>
          <p className="text-slate-500">Welcome back, {user?.name}</p>
        </div>
        <Link to="/post-job" className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2">
          <PlusCircle size={18} /> Post New Job
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-100 p-5">
            <div className={`w-10 h-10 ${colorMap[color]} rounded-lg flex items-center justify-center mb-3`}>
              <Icon size={20} />
            </div>
            <div className="text-2xl font-bold text-slate-900">{value}</div>
            <div className="text-sm text-slate-500">{label}</div>
          </div>
        ))}
      </div>

      {/* Recent Applications */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-slate-900">Recent Applications</h2>
          <span className="text-sm text-slate-400">{applications.length} total</span>
        </div>
        {applications.length === 0 ? (
          <p className="text-slate-400 text-sm py-6 text-center">No applications received yet</p>
        ) : (
          <div className="space-y-3">
            {applications.slice(0, 5).map((app) => (
              <div key={app._id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div>
                  <p className="font-medium text-slate-800 text-sm">{app.name}</p>
                  <p className="text-xs text-slate-400">{app.jobID?.title} • {app.email}</p>
                </div>
                <a href={app.resume?.url} target="_blank" rel="noreferrer" className="text-xs text-blue-600 font-medium hover:underline">View Resume</a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
