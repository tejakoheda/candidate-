import { useState } from "react";
import { FaMapMarkerAlt, FaBriefcase, FaGraduationCap, FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

// Dummy candidate data
const DUMMY_CANDIDATES = [
  {
    id: 1,
    name: "Alex Johnson",
    skills: ["React", "Node.js", "MongoDB", "TypeScript"],
    experience: 4,
    location: "New York, USA",
    salary: "$90,000",
    role: "Full Stack Developer",
    company: "Tech Solutions",
    education: "B.S. Computer Science",
  },
  {
    id: 2,
    name: "Sarah Williams",
    skills: ["Java", "Spring Boot", "AWS", "MySQL"],
    experience: 6,
    location: "San Francisco, USA",
    salary: "$120,000",
    role: "Backend Engineer",
    company: "Innovate Inc",
    education: "M.S. Software Engineering",
  },
  {
    id: 3,
    name: "Michael Chen",
    skills: ["Python", "Django", "PostgreSQL", "Docker"],
    experience: 2,
    location: "Remote",
    salary: "$75,000",
    role: "Python Developer",
    company: "Startup Co",
    education: "B.S. Information Technology",
  },
  {
    id: 4,
    name: "Priya Sharma",
    skills: ["React", "CSS", "HTML", "Redux", "Tailwind"],
    experience: 3,
    location: "London, UK",
    salary: "£60,000",
    role: "Frontend Developer",
    company: "Web Agency",
    education: "B.A. Graphic Design",
  },
  {
    id: 5,
    name: "David Smith",
    skills: ["C#", ".NET", "SQL Server", "Azure"],
    experience: 8,
    location: "Chicago, USA",
    salary: "$110,000",
    role: "Lead Developer",
    company: "Enterprise Corp",
    education: "Ph.D. Computer Science",
  }
];

const SearchCandidates = () => {
  const [filters, setFilters] = useState({
    keywords: "",
    location: "",
    minExperience: "",
    maxExperience: "",
    salary: "",
    company: "",
    designation: "",
    noticePeriod: "",
    industry: "",
    category: "",
  });

  const navigate = useNavigate();

  const [results, setResults] = useState(DUMMY_CANDIDATES);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const applySearch = (overrideKeywords = null) => {
    let filtered = [...DUMMY_CANDIDATES];
    const searchKeywords = overrideKeywords !== null ? overrideKeywords : filters.keywords;

    // Filter by Keywords (search in name, skills, role)
    if (searchKeywords.trim()) {
      const qList = searchKeywords.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
      filtered = filtered.filter(
        c => qList.some(q => 
             c.name.toLowerCase().includes(q) || 
             c.role.toLowerCase().includes(q) ||
             c.skills.some(skill => skill.toLowerCase().includes(q))
        )
      );
    }

    // Filter by Location
    if (filters.location.trim()) {
      filtered = filtered.filter(c => c.location.toLowerCase().includes(filters.location.toLowerCase()));
    }

    // Filter by Min/Max Experience
    if (filters.minExperience) {
        filtered = filtered.filter(c => c.experience >= parseInt(filters.minExperience));
    }
    if (filters.maxExperience) {
        filtered = filtered.filter(c => c.experience <= parseInt(filters.maxExperience));
    }
    
    // Filter by Company
    if (filters.company.trim()) {
        filtered = filtered.filter(c => c.company.toLowerCase().includes(filters.company.toLowerCase()));
    }
    
    // Filter by Designation
    if (filters.designation.trim()) {
        filtered = filtered.filter(c => c.role.toLowerCase().includes(filters.designation.toLowerCase()));
    }

    // Filter by Category
    if (filters.category) {
        if (filters.category === "Internship") {
            filtered = filtered.filter(c => c.experience === 0 || c.role.toLowerCase().includes("intern"));
        } else if (filters.category === "Non-IT") {
            // Simple heuristic for demo
            const itSkills = ["react", "node", "python", "java", "sql", "aws", "cloud", "developer", "engineer"];
            filtered = filtered.filter(c => !c.skills.some(s => itSkills.some(it => s.toLowerCase().includes(it))) && !c.role.toLowerCase().includes("developer"));
        } else if (filters.category === "IT") {
            const itSkills = ["react", "node", "python", "java", "sql", "aws", "cloud", "developer", "engineer"];
            filtered = filtered.filter(c => c.skills.some(s => itSkills.some(it => s.toLowerCase().includes(it))) || c.role.toLowerCase().includes("developer"));
        }
    }

    setResults(filtered);
  };

  const handleKeyDown = (e) => {
      if (e.key === 'Enter') {
          applySearch();
      }
  }

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* LEFT: Filters Panel */}
      <div className="w-full md:w-1/3 lg:w-1/4">
        <h2 className="text-xl font-bold text-gray-900 mb-6 hidden md:block opacity-0">Spacer</h2>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-4 sticky top-20">
          <div className="flex items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Filter</h3>
          </div>

          <div className="mb-6">
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Experience Level</label>
            <div className="grid grid-cols-1 gap-2">
              <button 
                onClick={() => { setFilters({...filters, category: "IT"}); applySearch(); }} 
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold transition-all ${filters.category === "IT" ? "bg-primary-600 text-white shadow-md shadow-primary-200" : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-100"}`}
              >
                <span>💻 IT Roles</span>
                {filters.category === "IT" && <span>✓</span>}
              </button>
              <button 
                onClick={() => { setFilters({...filters, category: "Non-IT"}); applySearch(); }} 
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold transition-all ${filters.category === "Non-IT" ? "bg-primary-600 text-white shadow-md shadow-primary-200" : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-100"}`}
              >
                <span>🏢 Non-IT Roles</span>
                {filters.category === "Non-IT" && <span>✓</span>}
              </button>
              <button 
                onClick={() => { setFilters({...filters, category: "Internship"}); applySearch(); }} 
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold transition-all ${filters.category === "Internship" ? "bg-primary-600 text-white shadow-md shadow-primary-200" : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-100"}`}
              >
                <span>🎓 Internships</span>
                {filters.category === "Internship" && <span>✓</span>}
              </button>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Quick Skill Filters</label>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => { setFilters({...filters, keywords: "React, Frontend, CSS"}); applySearch("React, Frontend, CSS"); }} className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold rounded-full border border-blue-200 transition-all active:scale-95">Frontend</button>
              <button onClick={() => { setFilters({...filters, keywords: "Node, Backend, MongoDB"}); applySearch("Node, Backend, MongoDB"); }} className="px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-200 transition-all active:scale-95">Backend</button>
              <button onClick={() => { setFilters({...filters, keywords: "AWS, Cloud, Azure"}); applySearch("AWS, Cloud, Azure"); }} className="px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold rounded-full border border-purple-200 transition-all active:scale-95">Cloud</button>
            </div>
          </div>

          <div className="space-y-4">
            {/* Basic Filters */}
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Keywords / Skills / Role</label>
              <input
                type="text"
                name="keywords"
                value={filters.keywords}
                onChange={handleFilterChange}
                onKeyDown={handleKeyDown}
                placeholder="e.g. React, Java, Manager"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Location</label>
              <input
                type="text"
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                onKeyDown={handleKeyDown}
                placeholder="City, State, or Country"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Experience (Years)</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  name="minExperience"
                  value={filters.minExperience}
                  onChange={handleFilterChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Min"
                  className="w-1/2 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                />
                <input
                  type="number"
                  name="maxExperience"
                  value={filters.maxExperience}
                  onChange={handleFilterChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Max"
                  className="w-1/2 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            </div>

            {/* Advanced Filters */}
            <div className="pt-4 border-t border-gray-100">
                <span className="text-sm font-semibold text-gray-700 block mb-3">Advanced Filters</span>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Current Company</label>
                    <input
                        type="text"
                        name="company"
                        value={filters.company}
                        onChange={handleFilterChange}
                        onKeyDown={handleKeyDown}
                        placeholder="e.g. Google, Amazon"
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md bg-gray-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Designation</label>
                    <input
                        type="text"
                        name="designation"
                        value={filters.designation}
                        onChange={handleFilterChange}
                        onKeyDown={handleKeyDown}
                        placeholder="e.g. Frontend Developer"
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md bg-gray-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Notice Period</label>
                    <select
                        name="noticePeriod"
                        value={filters.noticePeriod}
                        onChange={handleFilterChange}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md bg-gray-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary-500"
                    >
                        <option value="">Any</option>
                        <option value="immediate">Immediate</option>
                        <option value="15days">15 Days</option>
                        <option value="1month">1 Month</option>
                        <option value="2months">2 Months</option>
                    </select>
                  </div>
                </div>
            </div>

            <button
              onClick={applySearch}
              className="w-full mt-4 flex justify-center items-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
            >
              <FaSearch className="mr-2" /> Search Candidates
            </button>
            <button
              onClick={() => {
                  setFilters({
                      keywords: "", location: "", minExperience: "", maxExperience: "", salary: "", company: "", designation: "", noticePeriod: "", industry: ""
                  });
                  setResults(DUMMY_CANDIDATES);
              }}
              className="w-full mt-2 text-sm text-gray-500 hover:text-gray-700 underline"
            >
                Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT: Results Area */}
      <div className="w-full md:w-2/3 lg:w-3/4">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Applicants Overview</h1>
            <div className="flex items-center bg-white border border-gray-200 rounded-full shadow-sm pr-1 pl-4 py-1">
               <FaSearch className="text-gray-400 mr-2" />
               <input 
                  type="text" 
                  placeholder="Search candidate by name..." 
                  className="bg-transparent border-none focus:ring-0 text-sm w-48 xl:w-64"
               />
               <button className="bg-primary-600 text-white rounded-full px-4 py-1.5 text-sm font-medium hover:bg-primary-700 ml-2">
                 Search
               </button>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <button className="bg-primary-600 text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-sm shadow-primary-600/30">
                All Candidates ({results.length})
             </button>
             <button className="bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 px-5 py-2 rounded-lg text-sm font-semibold shadow-sm transition-colors">
                Shortlisted (1)
             </button>
          </div>
        </div>

        <div className="space-y-4">
          {results.length === 0 ? (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
                  <FaSearch className="h-6 w-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">No matching candidates found</h3>
              <p className="text-gray-500 text-sm">Try adjusting your filters or keywords to see more results.</p>
            </div>
          ) : (
            results.map((candidate) => {
              const requiredSkills = filters.keywords.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
              let matchPercentage = 0;
              let matchedCount = 0;
              if (requiredSkills.length > 0) {
                 matchedCount = requiredSkills.filter(req => 
                    candidate.skills.some(skill => skill.toLowerCase().includes(req)) || 
                    candidate.role.toLowerCase().includes(req)
                 ).length;
                 // Formula: (matchCount / totalSkills) * 100
                 matchPercentage = Math.round((matchedCount / requiredSkills.length) * 100);
                 
                 // Show range 60% -> 100% as requested (if it's a match at all, boost it for visualization if it's high)
                 // But the user said "Show matching % between candidate & job ... 3/5 -> 60%"
              }

              return (
              <div key={candidate.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group mt-4">
                <div className="absolute top-0 left-0 w-1 h-full bg-transparent group-hover:bg-primary-500 transition-colors"></div>
                
                {requiredSkills.length > 0 && (
                  <div className="absolute top-3 right-3 flex flex-col items-end">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border shadow-sm flex items-center gap-1 ${
                      matchPercentage >= 80 ? 'bg-green-50 text-green-700 border-green-200' : 
                      matchPercentage >= 50 ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : 'bg-red-50 text-red-700 border-red-200'
                    }`}>
                      🎯 {matchPercentage}% Match
                    </span>
                    <span className="text-[10px] text-gray-400 mt-1 mr-1">Skills: {matchedCount}/{requiredSkills.length}</span>
                  </div>
                )}
                
                <div className="flex flex-col sm:flex-row gap-4 w-full mt-2 lg:mt-0 lg:pr-32">
                  {/* Left Side: Avatar */}
                  <div className="flex-shrink-0">
                    <img className="h-14 w-14 rounded-full object-cover border border-gray-200" src={`https://ui-avatars.com/api/?name=${encodeURIComponent(candidate.name)}&background=random&color=fff`} alt={candidate.name} />
                  </div>
                  
                  {/* Middle to Right Content */}
                  <div className="flex-grow">
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-1">
                        <div className="flex items-center gap-3">
                            <h3 className="text-lg font-bold text-gray-900 leading-tight">{candidate.name}</h3>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-green-100 text-green-700">
                                Reviewed
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-100 text-blue-700">
                                Shortlisted
                            </span>
                        </div>
                        {/* Action Buttons Top Right */}
                        <div className="mt-2 sm:mt-0 flex flex-wrap gap-2 items-center lg:absolute lg:top-[unset] lg:-mt-10 lg:right-40">
                            <button className="p-2 text-gray-400 hover:text-yellow-500 hover:bg-yellow-50 rounded-md transition-colors border border-transparent">
                                🌟
                            </button>
                            <button className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors border border-transparent">
                                📥
                            </button>
                            <button 
                                onClick={() => navigate(`/recruiter/profile/${candidate.id}`)}
                                className="px-4 py-1.5 text-sm font-semibold text-primary-600 bg-white hover:bg-primary-50 rounded-full transition-colors border border-primary-200 shadow-sm ml-1"
                            >
                                View Profile
                            </button>
                        </div>
                    </div>

                    {/* Role Subtitle */}
                    <p className="text-gray-600 text-sm font-medium mb-3">{candidate.role}</p>

                    {/* Details Row */}
                    <div className="flex flex-wrap gap-y-2 gap-x-4 mb-4 text-xs text-gray-500 font-medium">
                        <span className="flex items-center">
                            <FaBriefcase className="mr-1.5 text-gray-400" /> {candidate.experience} years
                        </span>
                        <span className="flex items-center">
                            <FaGraduationCap className="mr-1.5 text-gray-400"/> {candidate.education}
                        </span>
                        <span className="flex items-center">
                            <FaMapMarkerAlt className="mr-1.5 text-gray-400" /> {candidate.location}
                        </span>
                    </div>

                    {/* Footer Row: Skills & Salary */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-3 border-t border-gray-100 w-full gap-4">
                        <div className="flex items-center gap-2">
                             <span className="text-xs text-gray-500 font-medium">Skills:</span>
                             <div className="flex flex-wrap gap-1.5">
                                {candidate.skills.slice(0, 4).map((skill, index) => (
                                <span
                                    key={index}
                                    className={`inline-flex items-center px-2 py-1 rounded text-xs font-semibold border ${
                                      requiredSkills.some(req => skill.toLowerCase().includes(req)) 
                                        ? 'bg-primary-100 text-primary-700 border-primary-200' 
                                        : 'bg-blue-50 text-blue-700 border-blue-100'
                                    }`}
                                >
                                    {skill}
                                </span>
                                ))}
                                {candidate.skills.length > 4 && (
                                   <span className="inline-flex items-center px-2 py-1 rounded text-xs font-semibold bg-gray-50 text-gray-600 border border-gray-200">
                                       +{candidate.skills.length - 4} more
                                   </span>
                                )}
                            </div>
                        </div>
                        <div className="text-sm font-medium">
                             <span className="text-gray-500 mr-2">Expected Salary:</span>
                             <span className="text-gray-900 font-bold">{candidate.salary}</span>
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            )})
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchCandidates;
