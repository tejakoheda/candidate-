import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  FaGoogle,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaUserTie,
} from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loginMethod, setLoginMethod] = useState("email"); // email, otp
  const [otpSent, setOtpSent] = useState(false);
  const { login, socialLogin, otpLogin } = useAuth();
  const navigate = useNavigate();

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result.success) {
      // Navigate based on user role
      const isAdmin = email.includes("admin");
      const isRecruiter = email.includes("recruiter");
      
      if (isAdmin) navigate("/admin");
      else if (isRecruiter) navigate("/recruiter/search");
      else navigate("/candidate");
    }
  };

  const handleSocialLogin = async (provider) => {
    const result = await socialLogin(provider);
    if (result.success) {
      navigate("/candidate");
    }
  };

  const handleSendOTP = () => {
    // Simulate sending OTP
    setOtpSent(true);
    alert("OTP sent to your phone: 123456 (Demo)");
  };

  const handleOTPLogin = async (e) => {
    e.preventDefault();
    const result = await otpLogin(phone, otp);
    if (result.success) {
      navigate("/candidate");
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side - Brand/Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative items-center justify-center overflow-hidden">
        {/* Abstract background elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <div className="absolute top-[20%] left-[10%] w-64 h-64 rounded-full bg-blue-500 mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-[30%] right-[20%] w-72 h-72 rounded-full bg-purple-500 mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[20%] left-[30%] w-80 h-80 rounded-full bg-indigo-500 mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="relative z-10 p-12 text-center max-w-lg">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-lg mb-8 shadow-2xl border border-white/20">
             <FaUserTie className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Elevate Your <br/>Hiring Experience
          </h1>
          <p className="text-lg text-slate-300">
            A premium portal designed for top-tier recruiters and candidates. Discover, connect, and hire the best talent seamlessly.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Sign in
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Don&apos;t have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-primary-600 hover:text-primary-500 transition-colors"
              >
                Register here
              </Link>
            </p>
          </div>

        {/* Demo Credentials */}
        {loginMethod === "email" && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm font-semibold text-blue-900 mb-2">
              Demo Credentials:
            </p>
            <div className="flex gap-2 mb-2">
              <button
                type="button"
                onClick={() => {
                  setEmail("candidate@example.com");
                  setPassword("password123");
                }}
                className="flex-1 px-3 py-1.5 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Fill Candidate
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail("admin@example.com");
                  setPassword("admin123");
                }}
                className="flex-1 px-3 py-1.5 text-xs bg-purple-600 text-white rounded hover:bg-purple-700"
              >
                Fill Admin
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail("recruiter@example.com");
                  setPassword("recruiter123");
                }}
                className="flex-1 px-3 py-1.5 text-xs bg-green-600 text-white rounded hover:bg-green-700"
              >
                Fill Recruiter
              </button>
            </div>
            <div className="text-xs text-blue-800 space-y-1">
              <p>
                <strong>Candidate:</strong> candidate@example.com / password123
              </p>
              <p>
                <strong>Recruiter:</strong> recruiter@example.com / recruiter123
              </p>
              <p>
                <strong>Admin:</strong> admin@example.com / admin123
              </p>
            </div>
          </div>
        )}

        {loginMethod === "otp" && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm font-semibold text-blue-900 mb-2">
              OTP Demo:
            </p>
            <div className="text-xs text-blue-800">
              <p>Use any phone number (e.g., +1234567890)</p>
              <p className="mt-1">
                <strong>OTP Code:</strong>{" "}
                <span className="font-mono bg-blue-100 px-2 py-1 rounded">
                  123456
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Login Method Toggle */}
        <div className="flex gap-2 justify-center">
          <button
            onClick={() => {
              setLoginMethod("email");
              setOtpSent(false);
            }}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              loginMethod === "email"
                ? "bg-primary-600 text-white shadow-md shadow-primary-600/20"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <FaEnvelope className="inline mr-2" />
            Email
          </button>
          <button
            onClick={() => {
              setLoginMethod("otp");
              setOtpSent(false);
            }}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              loginMethod === "otp"
                ? "bg-primary-600 text-white shadow-md shadow-primary-600/20"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <FaPhone className="inline mr-2" />
            OTP
          </button>
        </div>

        {/* Email Login Form */}
        {loginMethod === "email" && (
          <form className="mt-8 space-y-5" onSubmit={handleEmailLogin}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="appearance-none relative block w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className="appearance-none relative block w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5">
                     <span className="text-primary-600 hover:text-primary-500 cursor-pointer text-xs font-medium">Forgot Password?</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-slate-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600">
                Remember me
              </label>
            </div>

            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-lg text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 shadow-md shadow-primary-600/30 transition-all"
              >
                Sign in
              </button>
            </div>
          </form>
        )}

        {/* OTP Login Form */}
        {loginMethod === "otp" && (
          <form className="mt-8 space-y-6" onSubmit={handleOTPLogin}>
            <div className="space-y-4">
              <div>
                <label htmlFor="phone" className="sr-only">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              {otpSent && (
                <div>
                  <label htmlFor="otp" className="sr-only">
                    OTP
                  </label>
                  <input
                    id="otp"
                    name="otp"
                    type="text"
                    required
                    className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                  />
                </div>
              )}
              {!otpSent ? (
                <button
                  type="button"
                  onClick={handleSendOTP}
                  className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
                >
                  Send OTP
                </button>
              ) : (
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
                >
                  Verify OTP
                </button>
              )}
            </div>
          </form>
        )}

        {/* Social Login */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-slate-500">
                  or continue with
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-center space-x-6">
              <button
                onClick={() => handleSocialLogin("google")}
                className="inline-flex justify-center p-3 border border-slate-200 rounded-full shadow-sm bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 transition-colors"
              >
                <span className="sr-only">Sign in with Google</span>
                <FaGoogle className="h-6 w-6 text-red-500" />
              </button>
              <button
                onClick={() => handleSocialLogin("github")}
                className="inline-flex justify-center p-3 border border-slate-200 rounded-full shadow-sm bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 transition-colors"
              >
                <span className="sr-only">Sign in with GitHub</span>
                <FaGithub className="h-6 w-6 text-slate-900" />
              </button>
              <button
                onClick={() => handleSocialLogin("linkedin")}
                className="inline-flex justify-center p-3 border border-slate-200 rounded-full shadow-sm bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 transition-colors"
              >
                <span className="sr-only">Sign in with LinkedIn</span>
                <FaLinkedin className="h-6 w-6 text-blue-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
