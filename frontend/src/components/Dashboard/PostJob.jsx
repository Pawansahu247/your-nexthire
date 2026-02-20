import React, { useState, useContext } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Context } from "../../main";

const CATEGORIES = ["Technology", "Marketing", "Finance", "Design", "Healthcare", "Education", "Sales", "Engineering"];
const JOB_TYPES = ["Full-Time", "Part-Time", "Remote", "Internship", "Contract"];

const PostJob = () => {
  const { isAuthorized, user } = useContext(Context);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "", description: "", category: "", country: "", city: "", location: "", jobType: "",
    fixedSalary: "", salaryFrom: "", salaryTo: "", salaryType: "fixed",
  });
  const [loading, setLoading] = useState(false);

  if (!isAuthorized) return <Navigate to="/login" />;
  if (user?.role !== "Employer") return <Navigate to="/" />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    if (form.salaryType === "fixed") { payload.salaryFrom = undefined; payload.salaryTo = undefined; }
    else { payload.fixedSalary = undefined; }

    setLoading(true);
    try {
      const { data } = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/v1/job/post`, payload, { withCredentials: true });
      toast.success(data.message);
      navigate("/my-jobs");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to post job");
    } finally { setLoading(false); }
  };

  const input = "w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500 text-sm";

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Post a New Job</h1>
        <p className="text-slate-500 text-sm mb-8">Fill in the details to attract the right candidates</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-slate-700 block mb-1">Job Title *</label>
              <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Senior React Developer" className={input} required />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">Category *</label>
              <select name="category" value={form.category} onChange={handleChange} className={input + " bg-white"} required>
                <option value="">Select Category</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">Job Type *</label>
              <select name="jobType" value={form.jobType} onChange={handleChange} className={input + " bg-white"} required>
                <option value="">Select Type</option>
                {JOB_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">Country *</label>
              <input name="country" value={form.country} onChange={handleChange} placeholder="India" className={input} required />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">City *</label>
              <input name="city" value={form.city} onChange={handleChange} placeholder="Jabalpur" className={input} required />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-slate-700 block mb-1">Full Address *</label>
              <input name="location" value={form.location} onChange={handleChange} placeholder="123, Example Street, Jabalpur" className={input} required />
            </div>

            {/* Salary */}
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-slate-700 block mb-2">Salary *</label>
              <div className="flex gap-4 mb-3">
                {["fixed", "range"].map((type) => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="salaryType" value={type} checked={form.salaryType === type} onChange={handleChange} />
                    <span className="text-sm text-slate-700 capitalize">{type === "fixed" ? "Fixed Salary" : "Salary Range"}</span>
                  </label>
                ))}
              </div>
              {form.salaryType === "fixed" ? (
                <input name="fixedSalary" type="number" value={form.fixedSalary} onChange={handleChange} placeholder="e.g. 50000" className={input} />
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <input name="salaryFrom" type="number" value={form.salaryFrom} onChange={handleChange} placeholder="Min e.g. 30000" className={input} />
                  <input name="salaryTo" type="number" value={form.salaryTo} onChange={handleChange} placeholder="Max e.g. 70000" className={input} />
                </div>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-slate-700 block mb-1">Job Description *</label>
              <textarea name="description" rows={6} value={form.description} onChange={handleChange}
                placeholder="Describe the role, responsibilities, requirements..."
                className={input + " resize-none"} required />
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-all disabled:opacity-60">
            {loading ? "Posting..." : "Post Job"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostJob;
