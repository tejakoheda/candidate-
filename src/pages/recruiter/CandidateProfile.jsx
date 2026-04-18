import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMapMarkerAlt, FaBriefcase, FaGraduationCap, FaEnvelope, FaPhone } from "react-icons/fa";

// Duplicate dummy data for demo purposes since state isn't lifted in this sample
const DUMMY_CANDIDATES = [
  { id: 1, name: "Alex Johnson", skills: ["React", "Node.js", "MongoDB", "TypeScript"], experience: 4, location: "New York, USA", salary: "$90,000", role: "Full Stack Developer", company: "Tech Solutions", education: "B.S. Computer Science", phone: "+1 234-567-8900", email: "alex.j@example.com", noticePeriod: "1 month", industry: "IT-Software" },
  { id: 2, name: "Sarah Williams", skills: ["Java", "Spring Boot", "AWS", "MySQL"], experience: 6, location: "San Francisco, USA", salary: "$120,000", role: "Backend Engineer", company: "Innovate Inc", education: "M.S. Software Engineering", phone: "+1 987-654-3210", email: "sarah.w@example.com", noticePeriod: "Immediate", industry: "Fintech" },
  { id: 3, name: "Michael Chen", skills: ["Python", "Django", "PostgreSQL", "Docker"], experience: 2, location: "Remote", salary: "$75,000", role: "Python Developer", company: "Startup Co", education: "B.S. Information Technology", phone: "+1 555-123-4567", email: "michael.c@example.com", noticePeriod: "15 Days", industry: "EdTech" },
  { id: 4, name: "Priya Sharma", skills: ["React", "CSS", "HTML", "Redux", "Tailwind"], experience: 3, location: "London, UK", salary: "£60,000", role: "Frontend Developer", company: "Web Agency", education: "B.A. Graphic Design", phone: "+44 7700-900077", email: "priya.s@example.com", noticePeriod: "2 months", industry: "Advertising" },
  { id: 5, name: "David Smith", skills: ["C#", ".NET", "SQL Server", "Azure"], experience: 8, location: "Chicago, USA", salary: "$110,000", role: "Lead Developer", company: "Enterprise Corp", education: "Ph.D. Computer Science", phone: "+1 444-555-6666", email: "david.s@example.com", noticePeriod: "3 months", industry: "Healthcare IT" }
];

const CandidateProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [candidate, setCandidate] = useState(null);

    useEffect(() => {
        const found = DUMMY_CANDIDATES.find(c => c.id === parseInt(id));
        if (found) setCandidate(found);
    }, [id]);

    if (!candidate) return <div className="p-8 text-center">Loading Profile...</div>;

    return (
        <div className="max-w-5xl mx-auto mt-4 pb-12">
           <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium mb-6 transition-colors">
               <FaArrowLeft /> Back to Search
           </button>
           
           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
               <div className="h-32 bg-gradient-to-r from-primary-600 to-blue-500"></div>
               
               <div className="px-8 pb-8 relative">
                   <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 -mt-12 sm:-mt-16 mb-6">
                        <div className="flex items-end gap-x-5">
                            <img 
                                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(candidate.name)}&size=128&background=random`} 
                                alt={candidate.name}
                                className="h-24 w-24 sm:h-32 sm:w-32 rounded-full border-4 border-white shadow-md bg-white object-cover"
                            />
                            <div className="pb-2">
                                <h1 className="text-3xl font-bold text-gray-900">{candidate.name}</h1>
                                <p className="text-lg text-gray-600 font-medium">{candidate.role} at {candidate.company}</p>
                            </div>
                        </div>
                        <div className="flex gap-3 pb-2">
                            <button className="px-5 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors shadow-sm">
                                Download Resume
                            </button>
                            <a href={`tel:${candidate.phone.replace(/[^0-9+]/g, '')}`} className="px-5 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-sm flex items-center gap-2">
                                <FaPhone /> Call Candidate
                            </a>
                        </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 border-t border-gray-100 pt-8">
                       {/* Left Column */}
                        <div className="md:col-span-2 space-y-8">
                            <section>
                                <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
                                <p className="text-gray-600 leading-relaxed text-justify">
                                    Highly motivated and experienced {candidate.role} with {candidate.experience} years of expertise in building scalable applications. Proven track record of delivering high-quality solutions at {candidate.company}. Passionate about leveraging cutting-edge technologies to solve complex problems and drive business growth.
                                </p>
                            </section>
                            
                            <section>
                                <h2 className="text-xl font-bold text-gray-900 mb-4">Key Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {candidate.skills.map((skill, index) => (
                                        <span key={index} className="px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold border border-blue-100">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </section>

                            <section className="mt-8 pb-4">
                                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    📜 Certifications & Courses
                                    <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded font-black uppercase tracking-tighter shadow-sm border border-green-200 ml-2">Verified</span>
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                     <div className="bg-white p-4 rounded-xl border-2 border-dashed border-gray-100 flex items-center gap-4 hover:border-primary-200 transition-colors group cursor-pointer shadow-sm">
                                        <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 font-black text-xl shadow-inner group-hover:scale-110 transition-transform">
                                            M
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 text-sm">Meta Frontend Developer</p>
                                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Coursera • 2024</p>
                                        </div>
                                     </div>
                                     <div className="bg-white p-4 rounded-xl border-2 border-dashed border-gray-100 flex items-center gap-4 hover:border-primary-200 transition-colors group cursor-pointer shadow-sm">
                                        <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center text-green-600 font-black text-xl shadow-inner group-hover:scale-110 transition-transform">
                                            A
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 text-sm">AWS Cloud Solutions</p>
                                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Amazon • 2023</p>
                                        </div>
                                     </div>
                                </div>
                                <button className="mt-6 w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 font-bold hover:text-primary-600 hover:border-primary-400 transition-all text-sm flex items-center justify-center gap-2">
                                    + Add New Certificate
                                </button>
                            </section>
                        </div>

                       {/* Right Column */}
                       <div className="space-y-6 bg-gray-50 p-6 rounded-xl border border-gray-100">
                           <h3 className="font-bold text-gray-900 text-lg mb-4 border-b pb-2">Quick Info</h3>
                           
                           <div className="space-y-4">
                               <div className="flex items-start gap-3 text-gray-600">
                                   <FaBriefcase className="mt-1 text-gray-400" />
                                   <div>
                                       <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Experience</p>
                                       <p className="font-medium text-gray-900">{candidate.experience} Years</p>
                                   </div>
                               </div>
                               <div className="flex items-start gap-3 text-gray-600">
                                   <FaMapMarkerAlt className="mt-1 text-gray-400" />
                                   <div>
                                       <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Location</p>
                                       <p className="font-medium text-gray-900">{candidate.location}</p>
                                   </div>
                               </div>
                               <div className="flex items-start gap-3 text-gray-600">
                                   <FaGraduationCap className="mt-1 text-gray-400" />
                                   <div>
                                       <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Education</p>
                                       <p className="font-medium text-gray-900">{candidate.education}</p>
                                   </div>
                               </div>
                               <div className="flex items-start gap-3 text-gray-600">
                                   <span className="mt-1 text-gray-400 font-bold">💰</span>
                                   <div>
                                       <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Expected Salary</p>
                                       <p className="font-medium text-gray-900">{candidate.salary}</p>
                                   </div>
                               </div>
                               <div className="flex items-start gap-3 text-gray-600">
                                   <span className="mt-1 text-gray-400 font-bold">⏱️</span>
                                   <div>
                                       <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Notice Period</p>
                                       <p className="font-medium text-gray-900">{candidate.noticePeriod || "30 Days"}</p>
                                   </div>
                               </div>
                           </div>

                           <div className="border-t border-gray-200 mt-6 pt-6 space-y-4">
                                <div className="flex items-center gap-3 text-gray-600">
                                   <FaEnvelope className="text-gray-400" />
                                   <p className="font-medium text-gray-900 text-sm truncate">{candidate.email}</p>
                               </div>
                               <div className="flex items-center gap-3 text-gray-600">
                                   <FaPhone className="text-gray-400" />
                                   <p className="font-medium text-gray-900 text-sm">{candidate.phone}</p>
                               </div>
                           </div>
                       </div>
                   </div>
               </div>
           </div>
        </div>
    );
};

export default CandidateProfile;
