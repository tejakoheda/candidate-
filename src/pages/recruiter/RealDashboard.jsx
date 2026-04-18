import { FaUsers, FaBriefcase, FaUserCheck, FaArrowUp, FaArrowDown, FaChartLine } from "react-icons/fa";

const RealDashboard = () => {
  const stats = [
    { label: "Total Applications", value: "1,284", change: "+12%", increase: true, icon: <FaUsers /> },
    { label: "Active Jobs", value: "45", change: "+5%", increase: true, icon: <FaBriefcase /> },
    { label: "Hired This Month", value: "18", change: "-2%", increase: false, icon: <FaUserCheck /> },
    { label: "Avg. Match Rate", value: "78%", change: "+8%", increase: true, icon: <FaChartLine /> },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-3xl font-black text-gray-900 tracking-tight">Recruiter Dashboard</h1>
           <p className="text-gray-500 font-medium italic mt-1">Real-time recruitment performance metrics</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
           <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
           <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">Live Updates</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative">
            <div className={`absolute -right-4 -bottom-4 opacity-5 group-hover:scale-125 transition-transform text-gray-900 group-hover:text-primary-600`}>
               <div className="text-8xl">{stat.icon}</div>
            </div>
            
            <div className="flex flex-col gap-4">
               <div className="p-3 bg-gray-50 rounded-2xl w-fit text-gray-600 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                  {stat.icon}
               </div>
               <div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                  <div className="flex items-end gap-3">
                     <h3 className="text-3xl font-black text-gray-900 tracking-tighter">{stat.value}</h3>
                     <span className={`text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 border ${
                       stat.increase ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'
                     }`}>
                       {stat.increase ? <FaArrowUp /> : <FaArrowDown />}
                       {stat.change}
                     </span>
                  </div>
               </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
               <span className="w-1.5 h-6 bg-primary-600 rounded-full"></span>
               Recent Activity
            </h3>
            <div className="space-y-6">
               {[1, 2, 3].map(i => (
                 <div key={i} className="flex gap-4 items-start p-4 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center font-bold text-blue-600">
                       {i === 1 ? 'AJ' : i === 2 ? 'SW' : 'MC'}
                    </div>
                    <div className="flex-grow">
                       <p className="text-sm font-bold text-gray-900">{i === 1 ? 'Alex Johnson' : i === 2 ? 'Sarah Williams' : 'Michael Chen'} applied for <span className="text-primary-600">Frontend Developer</span></p>
                       <p className="text-xs text-gray-500 font-medium">2 hours ago</p>
                    </div>
                    <button className="text-[10px] font-black uppercase text-primary-600 hover:underline">View</button>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-gray-900 p-8 rounded-[2rem] text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/20 blur-3xl rounded-full"></div>
            <h3 className="text-xl font-black mb-6 relative z-10">Recruitment Tip</h3>
            <div className="bg-white/10 p-5 rounded-2xl border border-white/10 mb-8 relative z-10">
               <p className="text-sm font-medium italic text-gray-300 leading-relaxed">
                 "Candidates with high matching percentages (80%+) are 3x more likely to clear the first technical round."
               </p>
            </div>
            <div className="space-y-4 relative z-10">
               <p className="text-xs font-black uppercase tracking-widest text-primary-400">Quick Actions</p>
               <button className="w-full py-3 bg-white text-gray-900 rounded-xl font-bold text-sm hover:scale-105 transition-transform">Post New Job</button>
               <button className="w-full py-3 bg-white/10 text-white rounded-xl font-bold text-sm border border-white/20 hover:bg-white/20 transition-all">Schedule Interview</button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default RealDashboard;
