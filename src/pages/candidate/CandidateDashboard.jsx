import { Routes, Route } from "react-router-dom";
import CandidateLayout from "../../components/candidate/CandidateLayout";
import JobSearch from "../../components/candidate/JobSearch";
import JobListings from "../../components/candidate/JobListings";
import JobDetail from "../../components/candidate/JobDetail";
import ApplicationTracking from "../../components/candidate/ApplicationTracking";
import Notifications from "../../components/candidate/Notifications";
import Chatbot from "../../components/candidate/Chatbot";
import ResumeUpload from "../../components/candidate/ResumeUpload";
import ProfilePage from "../../components/candidate/ProfilePage";
import ResumeBuilder from "./ResumeBuilder";
import HikeCalculator from "../../components/HikeCalculator";
import InterviewQuestions from "./InterviewQuestions";
import AutoApply from "../../components/candidate/AutoApply";

const CandidateDashboard = () => {
  return (
    <CandidateLayout>
      <Routes>
        <Route index element={<JobListings />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="search" element={<JobSearch />} />
        <Route path="job/:id" element={<JobDetail />} />
        <Route path="applications" element={<ApplicationTracking />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="chatbot" element={<Chatbot />} />
        <Route path="upload-resume" element={<ResumeUpload />} />
        <Route path="resume-builder" element={<ResumeBuilder />} />
        <Route path="hike-calculator" element={<HikeCalculator />} />
        <Route path="auto-apply" element={<AutoApply />} />
        <Route path="interview-questions" element={<InterviewQuestions />} />
        <Route
          path="*"
          element={
            <div className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100 text-center text-gray-700">
              <h2 className="text-xl font-semibold mb-2">Page not found</h2>
              <p className="text-sm text-gray-500">This candidate route does not exist. Please try one of the sidebar links.</p>
            </div>
          }
        />
      </Routes>
    </CandidateLayout>
  );
};

export default CandidateDashboard;

