import React, { useState, useContext } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Upload, Send } from "lucide-react";
import { Context } from "../main";

const ApplyJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthorized, user } = useContext(Context);
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", phone: user?.phone || "", address: "", coverLetter: "" });
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isAuthorized) return <Navigate to="/login" />;
  if (user?.role !== "Job Seeker") return <Navigate to="/" />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resume) return toast.error("Please upload your resume");

    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    formData.append("resume", resume);

    setLoading(true);
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/v1/application/apply/${id}`,
        formData,
        { withCredentials: true, headers: { "Content-Type": "multipart/form-data" } }
      );
      toast.success(data.message);
      navigate("/my-applications");
    } catch (err) {
      toast.error(err.response?.data?.message || "Application failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Apply for Job</h1>
        <p className="text-slate-500 text-sm mb-8">Fill in your details to submit your application</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">Full Name *</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" required />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">Email *</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" required />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">Phone *</label>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" required />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">Address *</label>
              <input type="text" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" required />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1">Cover Letter *</label>
            <textarea rows={5} value={form.coverLetter} onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
              placeholder="Tell the employer why you're a great fit..."
              className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500 resize-none" required />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1">Resume (PDF/DOC) *</label>
            <label className="flex items-center gap-3 px-4 py-3 border-2 border-dashed border-slate-200 rounded-lg cursor-pointer hover:border-blue-300 transition-colors">
              <Upload size={18} className="text-slate-400" />
              <span className="text-sm text-slate-500">{resume ? resume.name : "Click to upload resume"}</span>
              <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => setResume(e.target.files[0])} />
            </label>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-60">
            {loading ? "Submitting..." : <><Send size={17} /> Submit Application</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplyJob;
