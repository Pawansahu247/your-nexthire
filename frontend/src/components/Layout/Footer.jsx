import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 mt-16">
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
<<<<<<< HEAD
        <img src="/NextHire.png" alt="NextHire" className="h-12 object-contain mb-3 brightness-0 invert opacity-80" />
=======
        <img src="/NextHire.png" alt="NextHire" className="h-32 object-contain mb-3 brightness-0 invert opacity-80" />
>>>>>>> 3aa88897c53b8bf7e202171da0b9373a06ca0184
        <p className="text-sm leading-relaxed">Connecting talented professionals with great companies. Find your dream job today.</p>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-3">Quick Links</h4>
        <div className="space-y-2 text-sm">
          <Link to="/" className="block hover:text-white transition-colors">Home</Link>
          <Link to="/jobs" className="block hover:text-white transition-colors">Browse Jobs</Link>
          <Link to="/register" className="block hover:text-white transition-colors">Register</Link>
          <Link to="/login" className="block hover:text-white transition-colors">Login</Link>
        </div>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-3">Contact</h4>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2"><Mail size={14} /> support@nexthire.com</div>
<<<<<<< HEAD
          <div className="flex items-center gap-2"><Phone size={14} /> +91 88156 38774</div>
          <div className="flex items-center gap-2"><MapPin size={14} /> Jabalpur, MP, India</div>
=======
          <div className="flex items-center gap-2"><Phone size={14} /> +91 88810 01010</div>
          <div className="flex items-center gap-2"><MapPin size={14} /> Ranchi, JH, India</div>
>>>>>>> 3aa88897c53b8bf7e202171da0b9373a06ca0184
        </div>
      </div>
    </div>
    <div className="border-t border-slate-800 text-center py-4 text-xs text-slate-600">
      © 2025 NextHire. All rights reserved.
    </div>
  </footer>
);

export default Footer;
