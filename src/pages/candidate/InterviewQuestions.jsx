import { useState } from "react";
import { FaListUl, FaLightbulb, FaBriefcase, FaChevronRight, FaTerminal, FaServer, FaCloud } from "react-icons/fa";

const QUESTION_BANK = {
  Frontend: [
    { q: "Explain the Virtual DOM in React.", hot: true },
    { q: "What are React Hooks and how do they work?", hot: true },
    { q: "Explain CSS Grid vs Flexbox.", hot: false },
    { q: "How do you optimize a React application?", hot: true },
    { q: "What is the difference between let, const, and var?", hot: false }
  ],
  Backend: [
    { q: "Explain the Event Loop in Node.js.", hot: true },
    { q: "What is middleware in Express.js?", hot: false },
    { q: "How does indexing work in MongoDB/SQL?", hot: true },
    { q: "Explain RESTful API principles.", hot: false },
    { q: "How do you handle authentication in Node.js?", hot: true }
  ],
  Cloud: [
    { q: "What is the difference between IaaS, PaaS, and SaaS?", hot: false },
    { q: "Explain the concept of Serverless compute.", hot: true },
    { q: "How do you secure an AWS S3 bucket?", hot: true },
    { q: "What are Docker containers?", hot: true },
    { q: "Explain Kubernetes orchestration.", hot: true }
  ]
};

const InterviewQuestions = () => {
  const [selectedRole, setSelectedRole] = useState("Frontend");

  const icons = {
    Frontend: <FaTerminal className="text-blue-500" />,
    Backend: <FaServer className="text-green-500" />,
    Cloud: <FaCloud className="text-purple-500" />,
  };

  return (
    <div className="w-full mt-4 max-w-5xl mx-auto px-4 pb-20">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-6">
        <div className="flex items-center gap-5">
            <div className="p-4 bg-white rounded-2xl shadow-xl text-primary-600 border border-gray-100 rotate-3">
              <FaBriefcase size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-gray-900 tracking-tight">Interview Prep Library</h1>
              <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">Master your next career move</p>
            </div>
        </div>

        <div className="flex gap-2 bg-white p-1.5 rounded-2xl shadow-lg border border-gray-100 overflow-x-auto w-full md:w-auto">
          {Object.keys(QUESTION_BANK).map(role => (
            <button
               key={role}
               onClick={() => setSelectedRole(role)}
               className={`px-5 py-2.5 rounded-xl text-sm font-black transition-all flex items-center gap-2 whitespace-nowrap ${
                 selectedRole === role ? 'bg-primary-600 text-white shadow-md shadow-primary-200' : 'text-gray-500 hover:bg-gray-50'
               }`}
            >
              {icons[role]} {role}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-4">
             {QUESTION_BANK[selectedRole].map((item, idx) => (
                <div key={idx} className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-100 transition-all cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-gray-100 group-hover:bg-primary-500 transition-colors"></div>
                    <div className="flex gap-5 items-start">
                        <div className="mt-1.5 p-2 bg-gray-50 rounded-lg text-yellow-500 group-hover:bg-yellow-50 transition-colors">
                            <FaLightbulb size={18} />
                        </div>
                        <div className="flex-grow">
                             <div className="flex items-center gap-3 mb-2">
                                <span className="text-[10px] font-black uppercase tracking-tighter px-2 py-0.5 bg-gray-100 text-gray-500 rounded border">Question {idx + 1}</span>
                                {item.hot && <span className="text-[10px] font-black uppercase tracking-tighter px-2 py-0.5 bg-red-100 text-red-600 rounded border border-red-200 animate-pulse">Hot Topic</span>}
                             </div>
                             <p className="text-gray-800 font-bold text-lg leading-relaxed">{item.q}</p>
                        </div>
                        <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity text-primary-500">
                             <FaChevronRight />
                        </div>
                    </div>
                </div>
             ))}
        </div>

        <div className="lg:col-span-4 space-y-6">
             <div className="bg-gradient-to-br from-primary-600 to-blue-700 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 opacity-10 rotate-12">
                   <FaBriefcase size={200} />
                </div>
                <h3 className="text-xl font-black mb-4 leading-tight">Ready for a real interview?</h3>
                <p className="text-primary-100 text-sm font-medium mb-8 leading-relaxed">Book a mock interview with our experts and get personalized feedback.</p>
                <button className="w-full py-4 bg-white text-primary-700 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-primary-50 transition-colors shadow-lg shadow-black/20">
                    Book Mock Interview
                </button>
             </div>

             <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl">
                 <h4 className="font-black text-gray-900 uppercase tracking-widest text-[10px] mb-6 flex items-center gap-2">
                    <FaListUl className="text-primary-600" /> Topic Coverage
                 </h4>
                 <div className="space-y-4">
                    {[
                      { name: "Logic & DS", p: 85, color: "bg-blue-500" },
                      { name: "Architecture", p: 70, color: "bg-purple-500" },
                      { name: "Best Practices", p: 95, color: "bg-green-500" }
                    ].map(t => (
                      <div key={t.name}>
                        <div className="flex justify-between items-center mb-1.5">
                            <span className="text-xs font-bold text-gray-600">{t.name}</span>
                            <span className="text-[10px] font-black text-gray-400">{t.p}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-gray-50 rounded-full overflow-hidden">
                            <div className={`h-full ${t.color}`} style={{ width: `${t.p}%` }}></div>
                        </div>
                      </div>
                    ))}
                 </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewQuestions;

