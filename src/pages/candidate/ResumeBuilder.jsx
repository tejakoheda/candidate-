import { useState } from "react";
import { FaArrowLeft, FaDownload, FaBriefcase, FaGraduationCap, FaTools, FaUser, FaPalette } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ResumeBuilder = () => {
  const navigate = useNavigate();
  const [template, setTemplate] = useState("modern");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    role: "",
    about: "",
    skills: "",
    education: "",
    experience: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePrint = () => {
    window.print();
  };

  const templates = [
    { id: "modern", name: "Modern Professional", color: "bg-blue-600" },
    { id: "classic", name: "Classic Minimal", color: "bg-gray-800" },
    { id: "creative", name: "Creative Edge", color: "bg-purple-600" },
  ];

  return (
    <div className="w-full mt-4 max-w-7xl mx-auto px-4 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-gray-500 hover:text-primary-600 font-bold transition-colors mb-2"
          >
            <FaArrowLeft /> Dashboard
          </button>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">AI Resume Builder <span className="text-primary-600 text-sm font-bold bg-primary-50 px-2 py-1 rounded ml-2">FREE</span></h1>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-black transition-all shadow-lg active:scale-95"
          >
            <FaDownload /> Download as PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* SIDEBAR: Form Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b">
               <FaPalette className="text-primary-600" />
               <h3 className="font-bold text-gray-900">Choose Template</h3>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-8">
              {templates.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTemplate(t.id)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                    template === t.id ? 'border-primary-500 bg-primary-50/50 shadow-sm' : 'border-gray-100 bg-gray-50 hover:border-gray-200'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full ${t.color}`}></div>
                  <span className="text-[10px] font-bold text-gray-700 text-center uppercase tracking-tight">{t.name}</span>
                </button>
              ))}
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-2 mb-2 text-primary-600">
                <FaUser size={14} />
                <span className="text-xs font-black uppercase tracking-widest">Personal Info</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm font-medium" placeholder="Jane Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Target Role</label>
                  <input type="text" name="role" value={formData.role} onChange={handleChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm font-medium" placeholder="Frontend Developer" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm font-medium" placeholder="jane@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Phone</label>
                  <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm font-medium" placeholder="+1 234 567 890" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Summary</label>
                <textarea name="about" value={formData.about} onChange={handleChange} rows="2" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm font-medium resize-none" placeholder="Passionate developer with 5+ years..." />
              </div>

              <div className="flex items-center gap-2 mb-2 pt-4 text-primary-600 border-t">
                <FaTools size={14} />
                <span className="text-xs font-black uppercase tracking-widest">Skills & Expertise</span>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Skills (comma separated)</label>
                <input type="text" name="skills" value={formData.skills} onChange={handleChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm font-medium" placeholder="React, Node.js, TypeScript" />
              </div>

              <div className="flex items-center gap-2 mb-2 pt-4 text-primary-600 border-t">
                <FaBriefcase size={14} />
                <span className="text-xs font-black uppercase tracking-widest">Experience</span>
              </div>
              <div>
                <textarea name="experience" value={formData.experience} onChange={handleChange} rows="3" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm font-medium resize-none" placeholder="Software Engineer at Google..." />
              </div>

              <div className="flex items-center gap-2 mb-2 pt-4 text-primary-600 border-t">
                <FaGraduationCap size={14} />
                <span className="text-xs font-black uppercase tracking-widest">Education</span>
              </div>
              <div>
                <textarea name="education" value={formData.education} onChange={handleChange} rows="2" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm font-medium resize-none" placeholder="B.S. in Computer Science, MIT" />
              </div>
            </div>
          </div>
        </div>

        {/* MAIN: Live Preview */}
        <div className="lg:col-span-7 lg:sticky lg:top-4 overflow-hidden shadow-2xl rounded-xl border border-gray-200">
           {/* Modern Template */}
           {template === 'modern' && (
             <div className="bg-white min-h-[842px] p-12 text-gray-800 font-sans print:p-0">
               <div className="flex justify-between items-start mb-10 border-b-4 border-blue-600 pb-8">
                  <div>
                    <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tight mb-2 underline decoration-blue-500 decoration-4 underline-offset-8">
                      {formData.name || "YOUR NAME"}
                    </h2>
                    <p className="text-xl font-bold text-blue-600 uppercase tracking-widest mt-4">{formData.role || "PROFESSIONAL ROLE"}</p>
                  </div>
                  <div className="text-right text-sm space-y-1 font-bold text-gray-500">
                    <p>{formData.email || "hello@example.com"}</p>
                    <p>{formData.phone || "+1 234 567 890"}</p>
                  </div>
               </div>

               <div className="space-y-10">
                  <section>
                    <h3 className="text-sm font-black text-blue-600 uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                      <span className="w-8 h-[2px] bg-blue-600"></span> Profile Summary
                    </h3>
                    <p className="text-gray-600 leading-relaxed font-medium pl-11">{formData.about || "Describe your professional journey and key strengths here."}</p>
                  </section>

                  <section>
                    <h3 className="text-sm font-black text-blue-600 uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                      <span className="w-8 h-[2px] bg-blue-600"></span> Experience
                    </h3>
                    <div className="pl-11 border-l-2 border-gray-100 ml-4">
                       <p className="text-gray-600 whitespace-pre-wrap leading-relaxed font-medium">{formData.experience || "A detailed list of your career milestones."}</p>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-sm font-black text-blue-600 uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                      <span className="w-8 h-[2px] bg-blue-600"></span> Skills
                    </h3>
                    <div className="flex flex-wrap gap-2 pl-11">
                      {formData.skills ? formData.skills.split(',').map((skill, i) => (
                        <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-bold border border-blue-100">{skill.trim()}</span>
                      )) : <span className="text-gray-400 italic">Your key expertise...</span>}
                    </div>
                  </section>

                  <section>
                    <h3 className="text-sm font-black text-blue-600 uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                      <span className="w-8 h-[2px] bg-blue-600"></span> Education
                    </h3>
                    <p className="text-gray-600 pl-11 font-medium">{formData.education || "University, Degree and Honors."}</p>
                  </section>
               </div>
             </div>
           )}

           {/* Classic Template */}
           {template === 'classic' && (
             <div className="bg-white min-h-[842px] p-16 text-gray-800 font-serif border-[12px] border-gray-100">
               <div className="text-center mb-12 border-b border-gray-200 pb-10">
                  <h2 className="text-3xl font-bold text-gray-900 tracking-wide mb-3 uppercase italic">
                    {formData.name || "YOUR NAME"}
                  </h2>
                  <div className="flex justify-center gap-6 text-xs font-medium text-gray-500 italic pb-4">
                    <span>{formData.email}</span>
                    <span>•</span>
                    <span>{formData.phone}</span>
                  </div>
                  <p className="text-lg font-medium text-gray-800 tracking-[0.15em] border-t border-gray-100 pt-4 max-w-xs mx-auto">{formData.role || "Professional Title"}</p>
               </div>

               <div className="space-y-12 max-w-2xl mx-auto">
                  <section>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center mb-6">Experience Record</h3>
                    <p className="text-gray-700 whitespace-pre-wrap leading-loose italic text-center">{formData.experience || "List your professional achievements here."}</p>
                  </section>
                  
                  <div className="grid grid-cols-2 gap-12 border-t border-gray-100 pt-10">
                    <section>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Expertise</h3>
                      <div className="space-y-2">
                        {formData.skills.split(',').map((s, i) => <p key={i} className="text-sm font-bold text-gray-700 italic border-l-2 border-gray-300 pl-3">{s.trim()}</p>)}
                      </div>
                    </section>
                    <section>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Academic</h3>
                      <p className="text-sm font-bold text-gray-700 italic">{formData.education}</p>
                    </section>
                  </div>
               </div>
             </div>
           )}

           {/* Creative Template */}
           {template === 'creative' && (
             <div className="bg-white min-h-[842px] flex font-sans">
               {/* Fixed Sidebar */}
               <div className="w-1/3 bg-purple-700 text-white p-10 flex flex-col pt-20">
                  <div className="mb-12">
                    <div className="w-24 h-24 bg-white/20 rounded-full mb-6 flex items-center justify-center border-4 border-white/10">
                      <FaUser size={40} className="text-white/80" />
                    </div>
                    <h2 className="text-2xl font-black leading-tight mb-2 underline decoration-white/40 decoration-wavy underline-offset-8">{formData.name || "YOUR NAME"}</h2>
                    <p className="text-purple-200 font-bold text-sm tracking-widest uppercase">{formData.role || "YOUR ROLE"}</p>
                  </div>

                  <div className="space-y-8 mt-auto pb-10">
                    <section>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] mb-4 text-purple-300">Contact</h3>
                      <div className="space-y-2 text-sm font-medium">
                        <p className="break-all">{formData.email}</p>
                        <p>{formData.phone}</p>
                      </div>
                    </section>

                    <section>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] mb-4 text-purple-300">Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {formData.skills.split(',').map((s, i) => (
                          <span key={i} className="px-2 py-1 bg-white/10 rounded text-[10px] font-bold border border-white/5">{s.trim()}</span>
                        ))}
                      </div>
                    </section>
                  </div>
               </div>

               {/* Content Area */}
               <div className="w-2/3 p-16 pt-24 bg-purple-50/20">
                  <section className="mb-16">
                    <h3 className="text-2xl font-black text-purple-900 mb-6 flex items-center gap-4">
                      About Me <span className="h-1 flex-grow bg-purple-100 rounded-full"></span>
                    </h3>
                    <p className="text-gray-600 leading-relaxed font-medium italic">{formData.about}</p>
                  </section>

                  <section className="mb-16">
                    <h3 className="text-2xl font-black text-purple-900 mb-6 flex items-center gap-4">
                      My Path <span className="h-1 flex-grow bg-purple-100 rounded-full"></span>
                    </h3>
                    <p className="text-gray-600 whitespace-pre-wrap leading-relaxed font-medium">{formData.experience}</p>
                  </section>

                  <section>
                    <h3 className="text-2xl font-black text-purple-900 mb-6 flex items-center gap-4">
                      Study <span className="h-1 flex-grow bg-purple-100 rounded-full"></span>
                    </h3>
                    <p className="text-gray-600 leading-relaxed font-bold">{formData.education}</p>
                  </section>
               </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;

