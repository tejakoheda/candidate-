import { FaBuilding, FaGlobe, FaUsers, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const CLIENTS = [
  { name: "Tech Solutions", industry: "IT-Software", employees: "500-1000", location: "New York, USA", website: "https://techsolutions.com", logo: "TS" },
  { name: "Innovate Inc", industry: "Fintech", employees: "100-500", location: "San Francisco, USA", website: "https://innovate.com", logo: "II" },
  { name: "Global Systems", industry: "E-commerce", employees: "5000+", location: "London, UK", website: "https://globalsys.com", logo: "GS" },
  { name: "Data Corp", industry: "Data Analytics", employees: "50-100", location: "Remote", website: "https://datacorp.io", logo: "DC" },
  { name: "Cloud Nine", industry: "Cloud Computing", employees: "200-500", location: "Chicago, USA", website: "https://cloud9.cloud", logo: "C9" },
  { name: "Web Agency", industry: "Digital Marketing", employees: "20-50", location: "Mumbai, India", website: "https://webagency.in", logo: "WA" },
];

const ClientsList = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-primary-600 font-bold mb-2 hover:translate-x-[-4px] transition-transform">
            <FaArrowLeft size={14} /> Back
          </button>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Our Elite Clients</h1>
          <p className="text-gray-500 font-medium max-w-md mt-2">Connecting top talent with industry-leading companies across the globe.</p>
        </div>
        <div className="flex -space-x-4">
           {CLIENTS.map((c, i) => (
             <div key={i} className={`h-12 w-12 rounded-full border-4 border-white flex items-center justify-center text-white font-bold text-xs ring-2 ring-gray-100 shadow-sm ${i % 3 === 0 ? 'bg-primary-500' : i % 3 === 1 ? 'bg-purple-500' : 'bg-green-500'}`}>
               {c.logo}
             </div>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CLIENTS.map((client, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-2xl transition-all group relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-32 h-32 opacity-5 translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform`}>
              <FaBuilding size={120} />
            </div>
            
            <div className="flex items-center gap-4 mb-6">
               <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-2xl font-black text-primary-600 shadow-inner group-hover:bg-primary-600 group-hover:text-white transition-all">
                 {client.logo}
               </div>
               <div>
                 <h3 className="text-xl font-bold text-gray-900 leading-tight">{client.name}</h3>
                 <span className="text-xs font-bold text-primary-600 uppercase tracking-widest">{client.industry}</span>
               </div>
            </div>

            <div className="space-y-4 mb-8">
               <div className="flex items-center gap-3 text-gray-500 text-sm font-medium">
                  <FaGlobe className="text-gray-300" />
                  <span>{client.website.replace('https://', '')}</span>
               </div>
               <div className="flex items-center gap-3 text-gray-500 text-sm font-medium">
                  <FaUsers className="text-gray-300" />
                  <span>{client.employees} Employees</span>
               </div>
               <div className="flex items-center gap-3 text-gray-500 text-sm font-medium">
                  <span className="text-gray-300 font-bold">📍</span>
                  <span>{client.location}</span>
               </div>
            </div>

            <button className="w-full py-4 bg-gray-50 text-gray-900 rounded-2xl font-bold text-sm group-hover:bg-primary-600 group-hover:text-white transition-all border border-gray-100 flex items-center justify-center gap-2">
              View Openings <FaGlobe size={12} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-20 p-12 bg-gray-900 rounded-[3rem] text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.2),transparent)]"></div>
          <h2 className="text-3xl font-black mb-4 relative z-10">Want to hire top talent?</h2>
          <p className="text-gray-400 font-medium mb-8 max-w-lg mx-auto relative z-10">Join 500+ companies who find their best employees through One Step B platform.</p>
          <button className="px-10 py-4 bg-white text-gray-900 rounded-2xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-all shadow-xl shadow-white/10 relative z-10">
            Partner With Us
          </button>
      </div>
    </div>
  );
};

export default ClientsList;
