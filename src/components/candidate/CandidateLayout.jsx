import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import SubscriptionModal from "./SubscriptionModal"; // Import added
import {
  FaSearch,
  FaBell,
  FaBolt,
  FaUpload,
  FaHome,
  FaUser,
  FaSignOutAlt,
  FaUserShield,
  FaFileAlt,
  FaMapMarkerAlt,
  FaBookmark,
  FaFilePdf,
  FaChartLine,
  FaLock, // Icon added
} from "react-icons/fa";

const CandidateLayout = ({ children }) => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [profile, setProfile] = useState(null);

  // --- SUBSCRIPTION CHECK BOOLEAN ---
  // Set to 'false' to show the locked state and popup
  const isPremiumUser = true;
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    } else {
      setProfile({
        fullName: "Pujitha Kamatam",
        headline: "Full Stack Developer | React | Node.js",
        location: "San Francisco, CA",
        connections: 487,
        profileViews: 142,
        openToWork: true,
      });
    }
  }, [location]);

  // Function to handle the Locked Click
  const handleProtectedAction = (e, path) => {
    if (!isPremiumUser && path === "/candidate/auto-apply") {
      if (e) e.preventDefault(); // Stop navigation
      setIsModalOpen(true); // Show Popup
      return false;
    }
    return true;
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <SubscriptionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            <div className="flex items-center">
              <Link
                to="/candidate"
                className="text-2xl font-bold text-primary-600 tracking-tight"
              >
                JobsPortal
              </Link>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl mx-8">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search jobs, skills, companies..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                  onClick={() => navigate("/candidate/search")}
                />
              </div>
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center gap-1">
              <Link
                to="/candidate"
                className={`flex flex-col items-center px-3 py-1 text-xs font-medium transition-colors ${
                  isActive("/candidate") || isActive("/candidate/")
                    ? "text-primary-600 border-b-2 border-primary-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <FaHome className="h-5 w-5 mb-0.5" />
                <span>Home</span>
              </Link>

              <Link
                to="/candidate/profile"
                className={`flex flex-col items-center px-3 py-1 text-xs font-medium transition-colors ${
                  isActive("/candidate/profile")
                    ? "text-primary-600 border-b-2 border-primary-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <FaUser className="h-5 w-5 mb-0.5" />
                <span>Me</span>
              </Link>

              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="flex flex-col items-center px-3 py-1 text-xs text-gray-500 hover:text-gray-700 relative font-medium"
                >
                  <FaBell className="h-5 w-5 mb-0.5" />
                  <span>Alerts</span>
                  <span className="absolute top-0 right-2 h-2 w-2 bg-red-500 rounded-full"></span>
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border z-50 p-4">
                    <p className="font-bold text-gray-900 mb-2">
                      Notifications
                    </p>
                    <p className="text-gray-500 text-sm">
                      Click on Notifications in sidebar to see all.
                    </p>
                  </div>
                )}
              </div>

              {/* UPDATED NAV BAR AUTO APPLY */}
              <button
                onClick={(e) =>
                  handleProtectedAction(e, "/candidate/auto-apply") &&
                  navigate("/candidate/auto-apply")
                }
                className={`animate-shine glow-btn flex flex-col items-center px-5 py-1 mx-2 text-xs font-bold rounded-lg shadow-lg shadow-red-600 transition-all border border-white/20 
                  ${
                    isPremiumUser
                      ? "bg-gradient-to-br from-blue-600 to-indigo-700 text-white"
                      : "bg-yellow-500 text-white-500 red-[0.5] "
                  }`}
              >
                {isPremiumUser ? (
                  <FaBolt className="h-4 w-4 mb-0.5 text-yellow-300" />
                ) : (
                  <FaLock className="h-4 w-4 mb-0.5  " />
                )}
                <span>{isPremiumUser ? "Auto Apply" : "Auto Apply"}</span>
              </button>

              <div className="relative flex items-center justify-center ml-2 mr-3">
                <Link
                  to="/candidate/hike-calculator"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wide transition-all shadow hover:shadow-lg transform hover:-translate-y-0.5 ${
                    isActive("/candidate/hike-calculator")
                      ? "bg-gradient-to-r from-primary-600 to-blue-600 text-white"
                      : "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                  }`}
                >
                  <FaChartLine className="h-3.5 w-3.5" />
                  <span>Hike Calc</span>
                </Link>
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 border-2 border-white bg-yellow-500"></span>
                </span>
              </div>

              {isAdmin && (
                <Link
                  to="/admin"
                  className="flex flex-col items-center px-3 py-1 text-xs text-gray-500 hover:text-gray-700 font-medium"
                >
                  <FaUserShield className="h-5 w-5 mb-0.5" />
                  <span>Admin</span>
                </Link>
              )}

              <div className="h-8 w-px bg-gray-200 mx-2"></div>

              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-white text-sm font-bold">
                  {profile?.fullName?.[0]?.toUpperCase() || "U"}
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                >
                  <FaSignOutAlt className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="max-w-7xl mx-auto flex gap-5 px-4 sm:px-6 lg:px-8 py-5">
        <aside className="w-64 flex-shrink-0">
          <div className="sticky top-20 h-[calc(100vh-100px)] overflow-y-auto pr-2 space-y-4 custom-scrollbar">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="h-16 bg-gradient-to-r from-primary-600 via-blue-500 to-cyan-400"></div>
              <div className="relative px-4 pb-4">
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                  <div className="h-16 w-16 rounded-full border-4 border-white bg-primary-600 flex items-center justify-center text-white text-xl font-bold shadow-md">
                    {profile?.fullName?.[0]?.toUpperCase() || "U"}
                  </div>
                </div>
                <div className="pt-10 text-center">
                  <p className="font-bold text-gray-900">
                    {profile?.fullName || "User"}
                  </p>
                  <p className="text-xs text-gray-500 line-clamp-1">
                    {profile?.headline}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden p-2">
              <nav className="space-y-0.5">
                {[
                  { to: "/candidate", icon: <FaHome />, label: "Home" },
                  {
                    to: "/candidate/profile",
                    icon: <FaUser />,
                    label: "My Profile",
                  },
                  {
                    to: "/candidate/search",
                    icon: <FaSearch />,
                    label: "Search Jobs",
                  },
                  {
                    to: "/candidate/applications",
                    icon: <FaFileAlt />,
                    label: "My Applications",
                  },
                  {
                    to: "/candidate/notifications",
                    icon: <FaBell />,
                    label: "Notifications",
                  },
                  {
                    to: "/candidate/upload-resume",
                    icon: <FaUpload />,
                    label: "Upload Resume",
                  },
                  {
                    to: "/candidate/auto-apply",
                    icon: <FaBolt />,
                    label: "Auto Apply",
                  },
                  {
                    to: "/candidate/resume-builder",
                    icon: <FaFilePdf />,
                    label: "Resume Builder",
                  },
                  {
                    to: "/candidate/interview-questions",
                    icon: <FaChartLine />,
                    label: "Interview Prep",
                  },
                  {
                    to: "/candidate/settings",
                    icon: <FaUserShield />,
                    label: "Settings",
                  },
                  {
                    to: "/candidate/bookmarks",
                    icon: <FaBookmark />,
                    label: "Bookmarks",
                  },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={(e) => handleProtectedAction(e, item.to)}
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors font-medium ${
                      isActive(item.to)
                        ? "bg-primary-50 text-primary-600"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="h-4 w-4">{item.icon}</span>
                      <span>{item.label}</span>
                    </div>
                    {/* Lock Icon in sidebar if it's auto-apply and user isn't premium */}
                    {item.to === "/candidate/auto-apply" && !isPremiumUser && (
                      <FaLock className="text-slate-400 text-[10px]" />
                    )}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <div className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary-600 cursor-pointer font-medium">
                <FaBookmark className="h-4 w-4" />
                <span>My saved jobs</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
};

export default CandidateLayout;
