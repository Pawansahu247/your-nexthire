import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { User, Mail, Phone, Briefcase, Calendar } from "lucide-react";
import { Context } from "../main";

const Profile = () => {
  const { isAuthorized, user } = useContext(Context);
  if (!isAuthorized) return <Navigate to="/login" />;

  const fields = [
    { icon: User, label: "Full Name", value: user?.name },
    { icon: Mail, label: "Email", value: user?.email },
    { icon: Phone, label: "Phone", value: user?.phone },
    { icon: Briefcase, label: "Role", value: user?.role },
    { icon: Calendar, label: "Member Since", value: new Date(user?.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
          <img src={user?.avatar?.url || "/default-avatar.png"} className="w-24 h-24 rounded-full object-cover border-4 border-white mx-auto mb-3" alt="avatar" />
          <h1 className="text-2xl font-bold text-white">{user?.name}</h1>
          <span className="bg-white/20 text-white text-sm px-3 py-1 rounded-full mt-2 inline-block">{user?.role}</span>
        </div>

        {/* Info */}
        <div className="p-8">
          <h2 className="font-semibold text-slate-900 mb-4">Account Information</h2>
          <div className="space-y-4">
            {fields.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl">
                <div className="w-9 h-9 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                  <Icon size={16} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">{label}</p>
                  <p className="text-sm font-medium text-slate-800">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-green-50 border border-green-100 rounded-xl flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <p className="text-sm text-green-700">Email verified ✓</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
