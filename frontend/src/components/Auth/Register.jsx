import React, { useState, useContext } from "react";
import { Camera, ArrowRight } from "lucide-react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Context } from "../../main";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", role: "" });
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const { isAuthorized } = useContext(Context);
  const navigate = useNavigate();

  if (isAuthorized) return <Navigate to="/" />;

  const handleAvatar = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatar(file);
    const reader = new FileReader();
    reader.onload = () => setAvatarPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, phone, password, role } = form;
    if (!name || !email || !phone || !password || !role) return toast.error("Please fill all fields");

    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    if (avatar) formData.append("avatar", avatar);

    setLoading(true);
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/v1/user/register`,
        formData,
        { withCredentials: true, headers: { "Content-Type": "multipart/form-data" } }
      );
      toast.success(data.message);
      navigate("/verify-otp", { state: { email } });
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 py-12 px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Create Account</h1>
          <p className="text-slate-500 mt-2">Join NextHire — Verify your Email to get started</p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Avatar */}
          <div className="md:col-span-2 flex flex-col items-center mb-2">
            <div className="relative w-24 h-24">
              <img src={avatarPreview || "/default-avatar.png"} className="w-24 h-24 rounded-full object-cover border-2 border-blue-500 p-0.5" alt="avatar" />
              <label className="absolute bottom-0 right-0 bg-blue-600 p-1.5 rounded-full text-white cursor-pointer shadow">
                <Camera size={15} />
                <input type="file" accept="image/*" className="hidden" onChange={handleAvatar} />
              </label>
            </div>
            <p className="text-xs text-slate-400 mt-2">Profile photo (optional)</p>
          </div>

          {/* Role */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Register As *</label>
            <select name="role" value={form.role} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500 bg-white text-slate-700">
              <option value="">Select Role</option>
              <option value="Employer">Employer</option>
              <option value="Job Seeker">Job Seeker</option>
            </select>
          </div>

          {/* Name */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Full Name *</label>
            <input type="text" name="name" placeholder="Pawan Sahu" value={form.name} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" />
          </div>

          {/* Email */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Email *</label>
            <input type="email" name="email" placeholder="pawan@example.com" value={form.email} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" />
          </div>

          {/* Phone */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Phone *</label>
            <input type="tel" name="phone" placeholder="9876543210" value={form.phone} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" />
          </div>

          {/* Password */}
          <div className="md:col-span-2 space-y-1">
            <label className="text-sm font-medium text-slate-700">Password * (min 8 characters)</label>
            <input type="password" name="password" placeholder="••••••••" value={form.password} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" />
          </div>

          <button type="submit" disabled={loading} className="md:col-span-2 w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-60">
            {loading ? "Sending OTP..." : <> Register & Send OTP <ArrowRight size={18} /> </>}
          </button>

          <p className="md:col-span-2 text-center text-sm text-slate-500">
            Already have an account? <Link to="/login" className="text-blue-600 font-semibold hover:underline">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
