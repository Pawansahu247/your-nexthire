import React, { useState } from "react";
import { Mail, Key } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/v1/user/forgot-password`, { email });
      toast.success(data.message);
      setSent(true);
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6 text-center border border-slate-100">
        <div className="mx-auto w-14 h-14 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center">
          <Key size={26} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Forgot Password?</h2>
          <p className="text-slate-500 text-sm mt-1">Enter your email to receive a reset link</p>
        </div>

        {sent ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-5">
            <p className="text-green-700 font-semibold">✅ Reset Link Sent!</p>
            <p className="text-slate-500 text-sm mt-1">Check <strong>{email}</strong>. Expires in 15 minutes.</p>
            <Link to="/login" className="mt-3 inline-block text-blue-600 hover:underline text-sm font-medium">Back to Login</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative text-left">
              <Mail className="absolute left-3 top-3 text-slate-400" size={17} />
              <input type="email" placeholder="Enter your registered email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" required />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-60">
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        )}
        <Link to="/login" className="block text-sm text-blue-600 hover:underline">← Back to Login</Link>
      </div>
    </div>
  );
};

export default ForgotPassword;
