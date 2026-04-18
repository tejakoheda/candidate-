import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FaUserPlus, FaEnvelope, FaLock, FaBuilding, FaUserTie, FaArrowRight } from "react-icons/fa";

const RecruiterSignup = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    fullName: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await signup({ ...formData, role: "recruiter" });
    setLoading(false);
    if (result.success) {
      navigate("/recruiter/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030712] relative overflow-hidden font-sans">
      {/* Background Blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-900/20 blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-900/20 blur-[120px]"></div>

      <div className="relative z-10 w-full max-w-md p-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 mb-6 shadow-xl shadow-indigo-500/20">
            <FaUserPlus className="text-white text-3xl" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Recruiter Registration</h1>
          <p className="text-gray-400 mt-2">Hire the top 1% talent today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative group">
            <FaBuilding className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors" />
            <input
              type="text"
              name="companyName"
              required
              placeholder="Company Name"
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              value={formData.companyName}
              onChange={handleChange}
            />
          </div>

          <div className="relative group">
            <FaUserTie className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors" />
            <input
              type="text"
              name="fullName"
              required
              placeholder="Full Name"
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="relative group">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors" />
            <input
              type="email"
              name="email"
              required
              placeholder="Business Email"
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="relative group">
            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors" />
            <input
              type="password"
              name="password"
              required
              placeholder="Password"
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/40 transition-all flex items-center justify-center gap-2 group mt-6"
          >
            {loading ? "Creating Account..." : "Unlock Talent Portal"}
            {!loading && <FaArrowRight className="group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <div className="mt-8 text-center space-y-4">
          <p className="text-gray-500 text-sm">
            Already have a recruiter account?{" "}
            <Link to="/recruiter/login" className="text-indigo-400 font-semibold hover:underline">
              Sign In
            </Link>
          </p>
          <div className="pt-4 border-t border-white/5">
            <Link to="/signup" className="text-xs text-gray-600 hover:text-gray-400 uppercase tracking-widest font-bold">
              Looking for a job? Candidate Signup
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterSignup;
