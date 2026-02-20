<<<<<<< HEAD
=======
// import React, { useContext, useState } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { Menu, X, LogOut, LayoutDashboard, FileText, ChevronDown, User } from "lucide-react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { Context } from "../../main";

// const Navbar = () => {
//   const { isAuthorized, setIsAuthorized, user, setUser } = useContext(Context);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [dropOpen, setDropOpen] = useState(false);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleLogout = async () => {
//     try {
//       await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/v1/user/logout`, { withCredentials: true });
//       setIsAuthorized(false);
//       setUser({});
//       toast.success("Logged out successfully");
//       navigate("/login");
//     } catch {
//       toast.error("Logout failed");
//     }
//   };

//   const isActive = (path) => location.pathname === path;

//   const navLink = (to, label) => (
//     <Link to={to} className={`text-sm font-medium transition-colors ${isActive(to) ? "text-pink-600" : "text-slate-600 hover:text-pink-500"}`}>
//       {label}
//     </Link>
//   );

//   return (
//     <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">

//           {/* Logo */}
//           <Link to="/" className="flex items-center gap-2">
//             <img src="/NextHire.png" alt="NextHire" className="h-10 w-auto object-contain" />
//           </Link>

//           {/* Desktop Nav */}
//           <div className="hidden md:flex items-center gap-6">
//             {navLink("/", "Home")}
//             {navLink("/jobs", "All Jobs")}
//             {isAuthorized && user?.role === "Employer" && (
//               <>
//                 {navLink("/dashboard", "Dashboard")}
//                 {navLink("/post-job", "Post Job")}
//                 {navLink("/my-jobs", "My Jobs")}
//               </>
//             )}
//             {isAuthorized && user?.role === "Job Seeker" && navLink("/my-applications", "My Applications")}
//           </div>

//           {/* Desktop Auth */}
//           <div className="hidden md:flex items-center gap-3">
//             {!isAuthorized ? (
//               <>
//                 <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-pink-500 transition-colors">Login</Link>
//                 <Link to="/register" className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
//                   Register
//                 </Link>
//               </>
//             ) : (
//               <div className="relative">
//                 <button onClick={() => setDropOpen(!dropOpen)} className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 hover:bg-slate-100 transition-colors">
//                   <img src={user?.avatar?.url || "/default-avatar.png"} className="w-7 h-7 rounded-full object-cover" alt="avatar" />
//                   <span className="text-sm font-medium text-slate-700">{user?.name?.split(" ")[0]}</span>
//                   <ChevronDown size={14} className="text-slate-500" />
//                 </button>
//                 {dropOpen && (
//                   <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-1 z-50">
//                     <Link to="/profile" onClick={() => setDropOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
//                       <User size={15} /> My Profile
//                     </Link>
//                     {user?.role === "Employer" && (
//                       <Link to="/dashboard" onClick={() => setDropOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
//                         <LayoutDashboard size={15} /> Dashboard
//                       </Link>
//                     )}
//                     {user?.role === "Job Seeker" && (
//                       <Link to="/my-applications" onClick={() => setDropOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
//                         <FileText size={15} /> My Applications
//                       </Link>
//                     )}
//                     <hr className="my-1 border-slate-100" />
//                     <button onClick={() => { handleLogout(); setDropOpen(false); }} className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50">
//                       <LogOut size={15} /> Logout
//                     </button>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>

//           {/* Mobile button */}
//           <button className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100" onClick={() => setMenuOpen(!menuOpen)}>
//             {menuOpen ? <X size={22} /> : <Menu size={22} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {menuOpen && (
//         <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3">
//           <Link to="/" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-slate-700 py-2">Home</Link>
//           <Link to="/jobs" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-slate-700 py-2">All Jobs</Link>
//           {isAuthorized && user?.role === "Employer" && (
//             <>
//               <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-slate-700 py-2">Dashboard</Link>
//               <Link to="/post-job" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-slate-700 py-2">Post Job</Link>
//               <Link to="/my-jobs" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-slate-700 py-2">My Jobs</Link>
//             </>
//           )}
//           {isAuthorized && user?.role === "Job Seeker" && (
//             <Link to="/my-applications" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-slate-700 py-2">My Applications</Link>
//           )}
//           {!isAuthorized ? (
//             <div className="flex gap-3 pt-2">
//               <Link to="/login" onClick={() => setMenuOpen(false)} className="flex-1 text-center border border-slate-200 rounded-lg py-2 text-sm font-medium">Login</Link>
//               <Link to="/register" onClick={() => setMenuOpen(false)} className="flex-1 text-center bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg py-2 text-sm font-medium">Register</Link>
//             </div>
//           ) : (
//             <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="w-full text-left text-sm font-medium text-red-500 py-2">Logout</button>
//           )}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;



>>>>>>> 3aa88897c53b8bf7e202171da0b9373a06ca0184
import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, LogOut, LayoutDashboard, FileText, ChevronDown, User } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import { Context } from "../../main";

const Navbar = () => {
  const { isAuthorized, setIsAuthorized, user, setUser } = useContext(Context);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/v1/user/logout`, { withCredentials: true });
      setIsAuthorized(false);
      setUser({});
      toast.success("Logged out successfully");
      navigate("/login");
    } catch {
      toast.error("Logout failed");
    }
  };

  const isActive = (path) => location.pathname === path;

  // Updated link styles for better visibility on gradient
  const navLink = (to, label) => (
    <Link 
      to={to} 
      className={`text-sm font-semibold transition-all duration-300 px-3 py-1 rounded-full ${
        isActive(to) 
          ? "bg-white/20 text-white shadow-sm" 
          : "text-white/80 hover:text-white hover:bg-white/10"
      }`}
    >
      {label}
    </Link>
  );

  return (
   <nav className="bg-blue-700/80 backdrop-blur-md sticky top-0 z-50 shadow-lg border-b border-white/10">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo - Added a white background or filter if needed for dark gradient */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <img src="/NextHire.png" alt="NextHire" className="h-44 w-auto object-contain brightness-0 invert" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            {navLink("/", "Home")}
            {navLink("/jobs", "All Jobs")}
            {isAuthorized && user?.role === "Employer" && (
              <>
                {navLink("/dashboard", "Dashboard")}
                {navLink("/post-job", "Post Job")}
                {navLink("/my-jobs", "My Jobs")}
              </>
            )}
            {isAuthorized && user?.role === "Job Seeker" && navLink("/my-applications", "My Applications")}
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-3">
            {!isAuthorized ? (
              <>
                <Link to="/login" className="text-sm font-medium text-white/90 hover:text-white transition-colors">Login</Link>
                <Link to="/register" className="bg-white text-purple-600 text-sm font-bold px-5 py-2 rounded-full hover:bg-opacity-90 transition-all shadow-md">
                  Register
                </Link>
              </>
            ) : (
              <div className="relative">
                <button 
                  onClick={() => setDropOpen(!dropOpen)} 
                  className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3 py-1 hover:bg-white/20 transition-all text-white"
                >
                  <img src={user?.avatar?.url || "/default-avatar.png"} className="w-7 h-7 rounded-full border border-white/30 object-cover" alt="avatar" />
                  <span className="text-sm font-medium">{user?.name?.split(" ")[0]}</span>
                  <ChevronDown size={14} className="text-white/70" />
                </button>
                
                {dropOpen && (
                  <div className="absolute right-0 mt-3 w-52 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-50 overflow-hidden">
                    <Link to="/profile" onClick={() => setDropOpen(false)} className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-purple-50 transition-colors">
                      <User size={16} className="text-purple-500" /> My Profile
                    </Link>
                    {user?.role === "Employer" && (
                      <Link to="/dashboard" onClick={() => setDropOpen(false)} className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-purple-50 transition-colors">
                        <LayoutDashboard size={16} className="text-purple-500" /> Dashboard
                      </Link>
                    )}
                    <hr className="my-1 border-slate-100" />
                    <button onClick={() => { handleLogout(); setDropOpen(false); }} className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors">
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile button */}
          <button className="md:hidden p-2 rounded-full text-white hover:bg-white/20 transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-6 space-y-4 shadow-xl">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block text-base font-semibold text-slate-800">Home</Link>
          <Link to="/jobs" onClick={() => setMenuOpen(false)} className="block text-base font-semibold text-slate-800">All Jobs</Link>
          {isAuthorized && user?.role === "Employer" && (
            <div className="space-y-4">
              <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block text-base font-semibold text-slate-800">Dashboard</Link>
              <Link to="/post-job" onClick={() => setMenuOpen(false)} className="block text-base font-semibold text-slate-800">Post Job</Link>
              <Link to="/my-jobs" onClick={() => setMenuOpen(false)} className="block text-base font-semibold text-slate-800">My Jobs</Link>
            </div>
          )}
          {!isAuthorized ? (
            <div className="flex flex-col gap-3 pt-4">
              <Link to="/login" onClick={() => setMenuOpen(false)} className="w-full text-center border-2 border-purple-500 rounded-xl py-2.5 text-purple-600 font-bold">Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="w-full text-center bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl py-2.5 font-bold shadow-lg">Register</Link>
            </div>
          ) : (
            <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="w-full text-left text-base font-bold text-red-500 pt-2">Logout</button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;