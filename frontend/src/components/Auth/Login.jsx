import React, { useState, useContext } from "react";
import { Mail, Lock, User, ArrowRight, Loader2 } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Context } from "../../main";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "", role: "" });
  const [loading, setLoading] = useState(false);
  const { isAuthorized, setIsAuthorized, setUser } = useContext(Context);
  const navigate = useNavigate();

  if (isAuthorized) return <Navigate to="/" />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.role) return toast.error("Please select a role");
    setLoading(true);
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/v1/user/login`,
        form,
        { withCredentials: true }
      );
      toast.success(data.message);
      setIsAuthorized(true);
      setUser(data.user);
      navigate(data.user.role === "Employer" ? "/dashboard" : "/");
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed";
      if (msg.includes("verify your email")) {
        toast.error("Please verify your email first!");
        navigate("/verify-otp", { state: { email: form.email } });
      } else {
        toast.error(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6 border border-slate-100">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">Welcome Back</h1>
          <p className="text-slate-500 mt-2">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Login As</label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-slate-400" size={17} />
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500 bg-white appearance-none">
                <option value="">Select Role</option>
                <option value="Employer">Employer</option>
                <option value="Job Seeker">Job Seeker</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-slate-400" size={17} />
              <input type="email" placeholder="pawan@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" required />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between">
              <label className="text-sm font-medium text-slate-700">Password</label>
              <Link to="/forgot-password" className="text-xs text-blue-600 hover:underline">Forgot Password?</Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-slate-400" size={17} />
              <input type="password" placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" required />
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-60">
            {loading ? <Loader2 className="animate-spin" size={20} /> : <> Sign In <ArrowRight size={18} /> </>}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500">
          Don't have an account? <Link to="/register" className="text-blue-600 font-semibold hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
