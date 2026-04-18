# One Step B 

One Step B is a premium, state-of-the-art HR Portal designed for seamless recruitment and job seeking. Built with a focus on high-fidelity UI/UX, the platform caters to three distinct users: **Candidates**, **Recruiters**, and **Admins**.

 Project Status: Frontend Complete
The frontend architecture, design system, and core user flows are implemented. All data interactions are currently handled via **Mock Data** and **LocalStorage**, making it ready for Backend Integration.

 Key Features Implemented

### Candidate Portal (Premium)

- **AI-Powered Resume Builder**: 3 Professional templates (Modern, Classic, Creative) with live preview and PDF export.
- **Interview Prep Library**: Role-based question bank with "Hot Topic" markers for Frontend, Backend, and Cloud.
- **Verified Certifications**: Dedicated section to showcase professional achievements and courses.
- **Hike Calculator Pro**: Advanced compensation tool with monthly impact analysis.
- **Smart Chatbot**: Global AI assistant with Q&A capabilities.

---

###  Recruiter Portal (Alpha)

- **Advanced Dashboard**: Real-time stats with % increase/decrease indicators (Green/Red).
- **Intelligent Match Score**: Precise matching logic (Skills matched / Total required) with detailed match breakdown.
- **Candidate Skill-Grid**: Quick filters for Frontend, Backend, and Cloud roles.
- **Category Filters**: Dedicated search for IT, Non-IT, and Internships.
- **Elite Clients Section**: Management of partner company profiles.
- **Direct Calling**: One-click `tel:` integration for instant candidate contact.

###  Admin Portal
- **Centralized Dashboard**: High-level statistics of the platform.
- **Job Management**: Complete UI to view, activate, deactivate, or delete job postings.
- **User & Client Management**: Interfaces to manage the platform's user base and partner clients.

###  Authentication & Security
- **Multi-Role Login**: Support for Candidate, Recruiter, and Admin roles.
- **JWT-Based Architecture**: Mock JWT implementation to simulate real production authentication flows.
- **Social & OTP Login**: UI and mock logic for Google/GitHub/LinkedIn and Phone OTP authentication.
- **Protected Routes**: Secure page access based on authentication status and user roles.

---

##  Tech Stack
- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS (Modular & Utility-first)
- **Icons**: React Icons (Font Awesome)
- **Global State**: React Context API (Auth & User State)
- **Navigation**: React Router DOM v6
- **Notifications**: React Hot Toast

---

##  Recent Modifications & Cleanup
- **Linter Optimization**: Resolved all major linting errors (`no-unused-vars`, `no-undef`, `react/no-unescaped-entities`).
- **Code Refinement**: Removed unused imports across 15+ files to optimize build size.
- **UI Logic Fixes**: Fixed `useEffect` missing imports and corrected sorting logic in Job Search.
- **Design Polish**: Enhanced the "Hike Calculator" and "Auto Apply" banners with modern gradients and micro-animations.

---

##  What Needs to be Implemented (Future Roadmap)

### 1. Backend Integration (High Priority)
- Transition from `localStorage` to a real API (Node.js/Express or similar).
- Implement actual database persistence (MongoDB/PostgreSQL).

### 2. Real AI Services
- Integrate OpenAI/Gemini API for the **AI Assistant**.
- Implement real NLP-based **Resume Parsing** (currently mocked).

### 3. File Storage
- Setup AWS S3 or Cloudinary for actual **Resume Uploads**.

### 4. Communication
- Implement real-time notifications via WebSockets.
- Email integration for application status updates.

### 5. Advanced Analytics
- Real charts (using Recharts or Chart.js) for Admin and Recruiter dashboards.

---

## ⚙️ Installation & Setup

1. **Clone the project**
   ```bash
   git clone <repo-url>
   ```
2. **Install Dependencies**
   ```bash
   npm install
   ```
3. **Run in Development**
   ```bash
   npm run dev
   ```
4. **Build for Production**
   ```bash
   npm run build
   ```
