import React, { useState, useRef, useContext } from "react";
import { ShieldCheck } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Context } from "../../main";

const VerifyOtp = () => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const refs = useRef([]);
  const { setIsAuthorized, setUser } = useContext(Context);
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  if (!email) { navigate("/register"); return null; }

  const handleChange = (i, val) => {
    if (!/^\d*$/.test(val)) return;
    const next = [...otp];
    next[i] = val.slice(-1);
    setOtp(next);
    if (val && i < 5) refs.current[i + 1]?.focus();
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) refs.current[i - 1]?.focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (paste.length === 6) { setOtp(paste.split("")); refs.current[5]?.focus(); }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const otpStr = otp.join("");
    if (otpStr.length < 6) return toast.error("Enter complete 6-digit OTP");
    setLoading(true);
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/v1/user/verify-otp`,
        { email, otp: otpStr },
        { withCredentials: true }
      );
      toast.success(data.message);
      setIsAuthorized(true);
      setUser(data.user);
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid OTP");
      setOtp(["", "", "", "", "", ""]);
      refs.current[0]?.focus();
    } finally { setLoading(false); }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      const { data } = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/v1/user/resend-otp`, { email });
      toast.success(data.message);
      setOtp(["", "", "", "", "", ""]);
      refs.current[0]?.focus();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to resend");
    } finally { setResending(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl text-center space-y-6 border border-slate-100">
        <div className="mx-auto w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
          <ShieldCheck size={30} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Verify Your Email</h2>
          <p className="text-slate-500 text-sm mt-2">OTP sent to <span className="font-semibold text-blue-600">{email}</span></p>
        </div>

        <form onSubmit={handleVerify} className="space-y-6">
          <div className="flex justify-center gap-3" onPaste={handlePaste}>
            {otp.map((d, i) => (
              <input key={i} ref={(el) => (refs.current[i] = el)} type="text" inputMode="numeric" maxLength={1} value={d}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className="w-12 h-12 text-center text-xl font-bold border-2 border-slate-200 rounded-xl outline-none focus:border-blue-500 transition-colors" />
            ))}
          </div>
          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:opacity-60">
            {loading ? "Verifying..." : "Verify Account"}
          </button>
        </form>

        <p className="text-slate-500 text-sm">
          Didn't receive OTP?{" "}
          <button onClick={handleResend} disabled={resending} className="text-blue-600 font-semibold hover:underline disabled:opacity-60">
            {resending ? "Sending..." : "Resend OTP"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default VerifyOtp;
