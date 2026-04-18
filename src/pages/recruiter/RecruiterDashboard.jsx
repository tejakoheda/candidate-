import { Routes, Route, Navigate } from "react-router-dom";
import RecruiterLayout from "../../components/recruiter/RecruiterLayout";
import SearchCandidates from "./SearchCandidates";
import CandidateProfile from "./CandidateProfile";
import HikeCalculator from "../../components/HikeCalculator";

import ClientsList from "../ClientsList";

import RealDashboard from "./RealDashboard";

const RecruiterDashboard = () => {
  return (
    <RecruiterLayout>
      <Routes>
        <Route path="/" element={<RealDashboard />} />
        <Route path="/dashboard" element={<RealDashboard />} />
        <Route path="/search" element={<SearchCandidates />} />
        <Route path="/jobs" element={<div className="p-8 bg-white rounded-xl shadow-sm border border-gray-100"><h2 className="text-2xl font-bold mb-4">Post & Manage Jobs</h2><p className="text-gray-500">Feature coming soon</p></div>} />
        <Route path="/applications" element={<div className="p-8 bg-white rounded-xl shadow-sm border border-gray-100"><h2 className="text-2xl font-bold mb-4">Job Applications</h2><p className="text-gray-500">Feature coming soon</p></div>} />
        <Route path="/candidates" element={<Navigate to="/recruiter/search" replace />} />
        <Route path="/analytics" element={<div className="p-8 bg-white rounded-xl shadow-sm border border-gray-100"><h2 className="text-2xl font-bold mb-4">Recruitment Analytics</h2><p className="text-gray-500">Feature coming soon</p></div>} />
        <Route path="/saved" element={
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
            <h3 className="text-lg font-medium text-gray-900">Saved Searches</h3>
            <p className="mt-2 text-gray-500">Coming soon</p>
          </div>
        } />
        <Route path="/profile/:id" element={<CandidateProfile />} />
        <Route path="/hike-calculator" element={<HikeCalculator />} />
        <Route path="/clients" element={<ClientsList />} />
      </Routes>
    </RecruiterLayout>
  );
};

export default RecruiterDashboard;
