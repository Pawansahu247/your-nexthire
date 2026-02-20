<<<<<<< HEAD
import React, { useState, useContext } from "react";
import { Camera, ArrowRight } from "lucide-react";
=======
// import React, { useState, useContext } from "react";
// import { Camera, ArrowRight } from "lucide-react";
// import { Link, useNavigate, Navigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { Context } from "../../main";

// const Register = () => {
//   const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", role: "" });
//   const [avatar, setAvatar] = useState(null);
//   const [avatarPreview, setAvatarPreview] = useState("");
//   const [loading, setLoading] = useState(false);
//   const { isAuthorized } = useContext(Context);
//   const navigate = useNavigate();

//   if (isAuthorized) return <Navigate to="/" />;

//   const handleAvatar = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     setAvatar(file);
//     const reader = new FileReader();
//     reader.onload = () => setAvatarPreview(reader.result);
//     reader.readAsDataURL(file);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const { name, email, phone, password, role } = form;
//     if (!name || !email || !phone || !password || !role) return toast.error("Please fill all fields");

//     const formData = new FormData();
//     Object.entries(form).forEach(([k, v]) => formData.append(k, v));
//     if (avatar) formData.append("avatar", avatar);

//     setLoading(true);
//     try {
//       const { data } = await axios.post(
//         `${import.meta.env.VITE_API_BASE_URL}/api/v1/user/register`,
//         formData,
//         { withCredentials: true, headers: { "Content-Type": "multipart/form-data" } }
//       );
//       toast.success(data.message);
//       navigate("/verify-otp", { state: { email } });
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Registration failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 py-12 px-4">
//       <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-slate-900">Create Account</h1>
//           <p className="text-slate-500 mt-2">Join NextHire — Verify your Email to get started</p>
//         </div>

//         <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
//           {/* Avatar */}
//           <div className="md:col-span-2 flex flex-col items-center mb-2">
//             <div className="relative w-24 h-24">
//               <img src={avatarPreview || "/default-avatar.png"} className="w-24 h-24 rounded-full object-cover border-2 border-blue-500 p-0.5" alt="avatar" />
//               <label className="absolute bottom-0 right-0 bg-blue-600 p-1.5 rounded-full text-white cursor-pointer shadow">
//                 <Camera size={15} />
//                 <input type="file" accept="image/*" className="hidden" onChange={handleAvatar} />
//               </label>
//             </div>
//             <p className="text-xs text-slate-400 mt-2">Profile photo (optional)</p>
//           </div>

//           {/* Role */}
//           <div className="space-y-1">
//             <label className="text-sm font-medium text-slate-700">Register As *</label>
//             <select name="role" value={form.role} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500 bg-white text-slate-700">
//               <option value="">Select Role</option>
//               <option value="Employer">Employer</option>
//               <option value="Job Seeker">Job Seeker</option>
//             </select>
//           </div>

//           {/* Name */}
//           <div className="space-y-1">
//             <label className="text-sm font-medium text-slate-700">Full Name *</label>
//             <input type="text" name="name" placeholder="Pawan Sahu" value={form.name} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" />
//           </div>

//           {/* Email */}
//           <div className="space-y-1">
//             <label className="text-sm font-medium text-slate-700">Email *</label>
//             <input type="email" name="email" placeholder="pawan@example.com" value={form.email} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" />
//           </div>

//           {/* Phone */}
//           <div className="space-y-1">
//             <label className="text-sm font-medium text-slate-700">Phone *</label>
//             <input type="tel" name="phone" placeholder="9876543210" value={form.phone} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" />
//           </div>

//           {/* Password */}
//           <div className="md:col-span-2 space-y-1">
//             <label className="text-sm font-medium text-slate-700">Password * (min 8 characters)</label>
//             <input type="password" name="password" placeholder="••••••••" value={form.password} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500" />
//           </div>

//           <button type="submit" disabled={loading} className="md:col-span-2 w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-60">
//             {loading ? "Sending OTP..." : <> Register & Send OTP <ArrowRight size={18} /> </>}
//           </button>

//           <p className="md:col-span-2 text-center text-sm text-slate-500">
//             Already have an account? <Link to="/login" className="text-blue-600 font-semibold hover:underline">Login</Link>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Register;


import React, { useState, useContext } from "react";
import { ArrowRight, Eye, EyeOff, User, Mail, Phone, Briefcase } from "lucide-react";
>>>>>>> 3aa88897c53b8bf7e202171da0b9373a06ca0184
import { Link, useNavigate, Navigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Context } from "../../main";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", role: "" });
<<<<<<< HEAD
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");
=======
  const [showPass, setShowPass] = useState(false);
>>>>>>> 3aa88897c53b8bf7e202171da0b9373a06ca0184
  const [loading, setLoading] = useState(false);
  const { isAuthorized } = useContext(Context);
  const navigate = useNavigate();

  if (isAuthorized) return <Navigate to="/" />;

<<<<<<< HEAD
  const handleAvatar = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatar(file);
    const reader = new FileReader();
    reader.onload = () => setAvatarPreview(reader.result);
    reader.readAsDataURL(file);
  };

=======
>>>>>>> 3aa88897c53b8bf7e202171da0b9373a06ca0184
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, phone, password, role } = form;
    if (!name || !email || !phone || !password || !role) return toast.error("Please fill all fields");

    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
<<<<<<< HEAD
    if (avatar) formData.append("avatar", avatar);
=======
>>>>>>> 3aa88897c53b8bf7e202171da0b9373a06ca0184

    setLoading(true);
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/v1/user/register`,
        formData,
<<<<<<< HEAD
        { withCredentials: true, headers: { "Content-Type": "multipart/form-data" } }
=======
        { withCredentials: true }
>>>>>>> 3aa88897c53b8bf7e202171da0b9373a06ca0184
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
<<<<<<< HEAD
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
=======
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700 flex-col items-center justify-center p-12 overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-[-80px] left-[-80px] w-72 h-72 bg-white/10 rounded-full" />
        <div className="absolute bottom-[-60px] right-[-60px] w-56 h-56 bg-white/10 rounded-full" />
        <div className="absolute top-1/2 right-[-40px] w-32 h-32 bg-white/10 rounded-full" />

        <div className="relative z-10 text-center text-white">
          <img src="/NextHire.png" alt="NextHire" className="h-48 mx-auto mb-8 drop-shadow-xl brightness-0 invert" />
          <h2 className="text-4xl font-extrabold mb-4 leading-tight">Start Your Career<br />Journey Today</h2>
          <p className="text-white/80 text-lg mb-10 max-w-sm mx-auto">Join thousands of professionals finding their dream jobs on NextHire.</p>

          {/* Feature pills */}
          <div className="space-y-3">
            {["✅ Free to register & apply", "✅ Verified employers only", "✅ Email OTP verification", "✅ 500+ active job listings"].map((f) => (
              <div key={f} className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 text-sm font-medium">
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 bg-slate-50">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <img src="/NextHire.png" alt="NextHire" className="h-14 mx-auto" />
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-slate-900">Create Account</h1>
            <p className="text-slate-500 mt-1">Fill in your details to get started</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Role selector - styled as cards */}
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">I am a...</label>
              <div className="grid grid-cols-2 gap-3">
                {["Employer", "Job Seeker"].map((r) => (
                  <button key={r} type="button" onClick={() => setForm({ ...form, role: r })}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 font-medium text-sm transition-all ${
                      form.role === r
                        ? "border-purple-500 bg-purple-50 text-purple-700"
                        : "border-slate-200 bg-white text-slate-600 hover:border-purple-200"
                    }`}>
                    <Briefcase size={16} />
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-slate-400" size={17} />
                <input type="text" name="name" placeholder="Pawan Sahu" value={form.name} onChange={handleChange}
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 bg-white text-sm transition-all" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-slate-400" size={17} />
                <input type="email" name="email" placeholder="pawan@example.com" value={form.email} onChange={handleChange}
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 bg-white text-sm transition-all" />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-1">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 text-slate-400" size={17} />
                <input type="tel" name="phone" placeholder="9876543210" value={form.phone} onChange={handleChange}
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 bg-white text-sm transition-all" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-1">Password</label>
              <div className="relative">
                <input type={showPass ? "text" : "password"} name="password" placeholder="Min 8 characters" value={form.password} onChange={handleChange}
                  className="w-full pl-4 pr-10 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 bg-white text-sm transition-all" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-3 text-slate-400 hover:text-slate-600">
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-60 mt-2 shadow-md shadow-purple-200">
              {loading ? "Sending OTP..." : <> Register & Verify Email <ArrowRight size={18} /> </>}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-5">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent hover:underline">
              Sign In
            </Link>
          </p>
        </div>
>>>>>>> 3aa88897c53b8bf7e202171da0b9373a06ca0184
      </div>
    </div>
  );
};

export default Register;
<<<<<<< HEAD
=======



// import React, { useState, useContext } from "react";
// import { Camera, ArrowRight, User, Mail, Phone, Briefcase, Eye, EyeOff } from "lucide-react";
// import { Link, useNavigate, Navigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { Context } from "../../main";

// const Register = () => {
//   const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", role: "" });
//   const [avatar, setAvatar] = useState(null);
//   const [avatarPreview, setAvatarPreview] = useState("");
//   const [showPass, setShowPass] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const { isAuthorized } = useContext(Context);
//   const navigate = useNavigate();

//   if (isAuthorized) return <Navigate to="/" />;

//   // Avatar Logic
//   const handleAvatar = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     setAvatar(file);
//     const reader = new FileReader();
//     reader.onload = () => setAvatarPreview(reader.result);
//     reader.readAsDataURL(file);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const { name, email, phone, password, role } = form;
//     if (!name || !email || !phone || !password || !role) return toast.error("Please fill all fields");

//     const formData = new FormData();
//     Object.entries(form).forEach(([k, v]) => formData.append(k, v));
//     if (avatar) formData.append("avatar", avatar);

//     setLoading(true);
//     try {
//       const { data } = await axios.post(
//         `${import.meta.env.VITE_API_BASE_URL}/api/v1/user/register`,
//         formData,
//         { 
//           withCredentials: true, 
//           headers: { "Content-Type": "multipart/form-data" } 
//         }
//       );
//       toast.success(data.message);
//       navigate("/verify-otp", { state: { email } });
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Registration failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   return (
//     <div className="min-h-screen flex">
//       {/* Left Panel - Instagram Style Gradient */}
//       <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700 flex-col items-center justify-center p-12 overflow-hidden">
//         {/* Decorative circles */}
//         <div className="absolute top-[-80px] left-[-80px] w-72 h-72 bg-white/10 rounded-full" />
//         <div className="absolute bottom-[-60px] right-[-60px] w-56 h-56 bg-white/10 rounded-full" />
        
//         <div className="relative z-10 text-center text-white">
//           <img src="/NextHire.png" alt="NextHire" className="h-40 mx-auto mb-8 drop-shadow-xl brightness-0 invert" />
//           <h2 className="text-4xl font-extrabold mb-4 leading-tight">Start Your Career<br />Journey Today</h2>
//           <p className="text-white/80 text-lg mb-10 max-w-sm mx-auto">Join thousands of professionals finding their dream jobs on NextHire.</p>

//           <div className="space-y-3">
//             {["✅ Free to register & apply", "✅ Verified employers only", "✅ Email OTP verification", "✅ 500+ active job listings"].map((f) => (
//               <div key={f} className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 text-sm font-medium">
//                 {f}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Right Panel - Form */}
//       <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 bg-slate-50">
//         <div className="w-full max-w-md">
//           <div className="mb-8">
//             <h1 className="text-3xl font-extrabold text-slate-900">Create Account</h1>
//             <p className="text-slate-500 mt-1">Fill in your details to get started</p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-4">
//             {/* Profile Pic Upload Section */}
//             <div className="flex flex-col items-center mb-6">
//               <div className="relative group">
//                 <div className="w-24 h-24 rounded-full border-4 border-white shadow-md overflow-hidden bg-slate-200 flex items-center justify-center">
//                   {avatarPreview ? (
//                     <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
//                   ) : (
//                     <User size={40} className="text-slate-400" />
//                   )}
//                 </div>
//                 <label className="absolute bottom-0 right-0 bg-gradient-to-r from-pink-500 to-purple-600 p-2 rounded-full text-white cursor-pointer hover:scale-110 transition-transform shadow-lg border-2 border-white">
//                   <Camera size={16} />
//                   <input type="file" accept="image/*" onChange={handleAvatar} className="hidden" />
//                 </label>
//               </div>
//               <p className="text-[12px] font-medium text-slate-400 mt-2 uppercase tracking-wider">Profile Photo</p>
//             </div>

//             {/* Role selection card style */}
//             <div>
//               <label className="text-sm font-semibold text-slate-700 block mb-2">I am an...</label>
//               <div className="grid grid-cols-2 gap-3">
//                 {["Employer", "Job Seeker"].map((r) => (
//                   <button key={r} type="button" onClick={() => setForm({ ...form, role: r })}
//                     className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 font-medium text-sm transition-all ${
//                       form.role === r
//                         ? "border-purple-500 bg-purple-50 text-purple-700 shadow-sm"
//                         : "border-slate-200 bg-white text-slate-600 hover:border-purple-200"
//                     }`}>
//                     <Briefcase size={16} />
//                     {r}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Name */}
//             <div className="relative">
//               <User className="absolute left-3 top-3.5 text-slate-400" size={17} />
//               <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange}
//                 className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-400 bg-white text-sm transition-all" />
//             </div>

//             {/* Email */}
//             <div className="relative">
//               <Mail className="absolute left-3 top-3.5 text-slate-400" size={17} />
//               <input type="email" name="email" placeholder="Email Address" value={form.email} onChange={handleChange}
//                 className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-400 bg-white text-sm transition-all" />
//             </div>

//             {/* Phone */}
//             <div className="relative">
//               <Phone className="absolute left-3 top-3.5 text-slate-400" size={17} />
//               <input type="tel" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange}
//                 className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-400 bg-white text-sm transition-all" />
//             </div>

//             {/* Password */}
//             <div className="relative">
//               <input type={showPass ? "text" : "password"} name="password" placeholder="Password (min 8 characters)" value={form.password} onChange={handleChange}
//                 className="w-full pl-4 pr-10 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-400 bg-white text-sm transition-all" />
//               <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600">
//                 {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
//               </button>
//             </div>

//             {/* Submit Button */}
//             <button type="submit" disabled={loading}
//               className="w-full bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white font-bold py-3.5 rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-60 mt-4 shadow-lg shadow-purple-200 uppercase tracking-wide text-sm">
//               {loading ? "Processing..." : <> Register & Send OTP <ArrowRight size={18} /> </>}
//             </button>
//           </form>

//           <p className="text-center text-sm text-slate-500 mt-6">
//             Already have an account?{" "}
//             <Link to="/login" className="font-bold text-purple-600 hover:underline">
//               Sign In
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;
>>>>>>> 3aa88897c53b8bf7e202171da0b9373a06ca0184
