import { Link } from 'react-router-dom';
import { FaArrowRight, FaSearch, FaUserTie, FaBolt, FaChartLine, FaShieldAlt } from 'react-icons/fa';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#030712] text-gray-50 selection:bg-indigo-500/30 overflow-hidden font-sans">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-900/20 blur-[120px] mix-blend-screen"></div>
        <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-900/20 blur-[100px] mix-blend-screen"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-purple-900/10 blur-[130px] mix-blend-screen"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed w-full bg-[#030712]/60 backdrop-blur-xl z-50 border-b border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3 group cursor-pointer">
               <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-blue-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
                  <FaUserTie className="text-white text-lg" />
               </div>
               <span className="text-2xl font-bold tracking-tight text-white">One Step B</span>
            </div>
            <div className="hidden md:flex space-x-10">
              <a href="#features" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Platform</a>
              <a href="#solutions" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Solutions</a>
              <a href="#customers" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Customers</a>
            </div>
            <div className="flex items-center space-x-5">
              <Link to="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Sign in
              </Link>
              <Link to="/signup" className="hidden sm:inline-flex items-center justify-center bg-white text-gray-950 font-bold px-5 py-2.5 rounded-full hover:bg-gray-200 transition-all hover:scale-105">
                Start Hiring <FaArrowRight className="ml-2 text-xs" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-16">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-medium text-sm mb-8 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 relative">
               <span className="absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75 animate-ping"></span>
            </span>
            Introducing the Next-Gen Recruiter Portal
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-tighter mb-8 leading-[1.05] text-white">
            Hire the Top 1%. <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
              Without the friction.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            One Step B empowers recruiters with AI-driven talent sourcing, seamless tracking, and beautiful candidate profiles—all in one high-performance dashboard.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/signup" className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 text-white font-bold text-lg px-8 py-4 rounded-full transition-all shadow-[0_0_40px_-10px_rgba(99,102,241,0.5)] hover:shadow-[0_0_60px_-15px_rgba(99,102,241,0.7)] hover:-translate-y-1">
              Start your free trial
            </Link>
            <Link to="/login" className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-lg px-8 py-4 rounded-full transition-all backdrop-blur-md">
              Book a Demo
            </Link>
          </div>
        </div>



        {/* Feature Bento Box */}
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-40">
           <div className="mb-16">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Precision tools.<br/> <span className="text-gray-400">Zero compromises.</span></h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Large Feature Card */}
              <div className="md:col-span-2 md:row-span-2 bg-[#0d1326]/60 border border-white/5 rounded-3xl p-8 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                    <FaBolt size={100} className="text-blue-500" />
                 </div>
                 <h3 className="text-2xl font-bold mb-4 relative z-10 text-white">Lightning Fast Search</h3>
                 <p className="text-gray-400 relative z-10 max-w-sm mb-8 leading-relaxed">
                   Query our database of over 500,000 top-tier professionals in milliseconds. Advanced filtering by skills, location, and experience.
                 </p>
                 <div className="mt-auto h-48 rounded-xl border border-white/10 bg-[#050814] p-4 flex items-center justify-center relative z-10">
                    <div className="w-full h-12 rounded-full border border-white/10 bg-white/5 flex items-center px-4 gap-3">
                        <FaSearch className="text-gray-500" />
                        <span className="text-gray-400 text-sm">&quot;React UI Developer in New York&quot;</span>
                        <div className="ml-auto w-1 mb-1 animate-pulse font-bold text-indigo-400">|</div>
                    </div>
                 </div>
              </div>

              {/* Smaller Card 1 */}
              <div className="md:col-span-2 bg-gradient-to-br from-indigo-900/20 to-purple-900/10 border border-white/5 rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden">
                 <FaChartLine className="text-3xl text-indigo-400 mb-5" />
                 <h3 className="text-xl font-bold mb-3 text-white">AI-Powered Shortlisting</h3>
                 <p className="text-gray-400 leading-relaxed text-sm">
                   Our smart algorithm analyzes applicant resumes and perfectly ranks them against your job requirements automatically.
                 </p>
              </div>

              {/* Smaller Card 2 */}
              <div className="md:col-span-1 bg-[#0d1326]/60 border border-white/5 rounded-3xl p-8 flex flex-col justify-center">
                 <h3 className="text-4xl font-extrabold text-white mb-2">95%</h3>
                 <p className="text-gray-400 text-sm">Faster time to hire</p>
              </div>

              {/* Smaller Card 3 */}
              <div className="md:col-span-1 bg-[#0d1326]/60 border border-white/5 rounded-3xl p-8 flex flex-col justify-center">
                 <FaShieldAlt className="text-3xl text-blue-400 mb-4" />
                 <h3 className="font-bold text-white mb-2">Verified Profiles</h3>
                 <p className="text-gray-400 text-sm">Every candidate undergoes rigorous identity and skill verification.</p>
              </div>
           </div>
        </section>

        {/* Marquee Segment */}
        <section id="customers" className="mt-32 py-10 border-y border-white/5 overflow-hidden relative flex">
           <div className="absolute left-0 w-32 h-full bg-gradient-to-r from-[#030712] to-transparent z-10"></div>
           <div className="absolute right-0 w-32 h-full bg-gradient-to-l from-[#030712] to-transparent z-10"></div>
           <div className="flex gap-16 items-center animate-[marquee_20s_linear_infinite] whitespace-nowrap opacity-40">
              <span className="text-2xl font-bold tracking-widest text-gray-500 uppercase">Acme Corp</span>
              <span className="text-2xl font-bold tracking-widest text-gray-500 uppercase">Globex</span>
              <span className="text-2xl font-bold tracking-widest text-gray-500 uppercase">Soylent</span>
              <span className="text-2xl font-bold tracking-widest text-gray-500 uppercase">Initech</span>
              <span className="text-2xl font-bold tracking-widest text-gray-500 uppercase">Umbrella</span>
              <span className="text-2xl font-bold tracking-widest text-gray-500 uppercase">Stark Industries</span>
              {/* Duplicates for infinite scroll */}
              <span className="text-2xl font-bold tracking-widest text-gray-500 uppercase">Acme Corp</span>
              <span className="text-2xl font-bold tracking-widest text-gray-500 uppercase">Globex</span>
           </div>
        </section>

        {/* Solutions Dual Section */}
        <section id="solutions" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32 relative">
           <div className="mb-20 text-center">
              <div className="inline-flex items-center px-4 py-2 border border-purple-500/20 rounded-full text-purple-300 text-sm font-medium bg-purple-500/10 mb-6">
                 Built for Both Sides of the Interview
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white">One unified ecosystem.</h2>
              <p className="text-lg text-gray-400 max-w-2xl mx-auto">Whether you&apos;re looking for your next big opportunity or building your dream team, One Step B has an immersive dashboard built just for you.</p>
           </div>

           <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
              {/* Candidate Side */}
              <div className="order-2 md:order-1 bg-gradient-to-b from-[#0a0f1d] to-[#030712] border border-white/5 rounded-[2rem] p-8 md:p-12 relative overflow-hidden group hover:border-[#3b82f6]/30 transition-colors">
                 <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/20 blur-[80px] rounded-full"></div>
                 <h3 className="text-3xl font-bold text-white mb-6 pt-4">For Candidates</h3>
                 <ul className="space-y-6">
                    <li className="flex items-start">
                       <span className="bg-blue-500/10 p-2 rounded-lg mr-4 border border-blue-500/20">
                          <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                       </span>
                       <div>
                          <h4 className="text-white font-bold mb-1">Smart Job Matching</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">No more endless scrolling. Our AI matches your skills to the perfect job listings.</p>
                       </div>
                    </li>
                    <li className="flex items-start">
                       <span className="bg-blue-500/10 p-2 rounded-lg mr-4 border border-blue-500/20">
                          <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                       </span>
                       <div>
                          <h4 className="text-white font-bold mb-1">Instant Resume Parsing</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">Upload your PDF and our platform instantly structures it into an impressive digital profile.</p>
                       </div>
                    </li>
                    <li className="flex items-start">
                       <span className="bg-blue-500/10 p-2 rounded-lg mr-4 border border-blue-500/20">
                          <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                       </span>
                       <div>
                          <h4 className="text-white font-bold mb-1">AI Chatbot Assistant</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">Prepare for interviews and get resume tips with a 24/7 AI career counselor.</p>
                       </div>
                    </li>
                 </ul>
                 <div className="mt-10">
                    <Link to="/login" className="inline-flex items-center text-blue-400 font-semibold hover:text-blue-300 transition-colors">Explore Candidate Tools <FaArrowRight className="ml-2 text-xs" /></Link>
                 </div>
              </div>

              {/* Recruiter Side */}
              <div className="order-1 md:order-2 bg-gradient-to-b from-indigo-900/40 to-[#030712] border border-indigo-500/20 rounded-[2rem] p-8 md:p-12 relative overflow-hidden group hover:border-indigo-500/50 transition-colors shadow-2xl shadow-indigo-900/20">
                 <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/20 blur-[80px] rounded-full"></div>
                 <h3 className="text-3xl font-bold text-white mb-6 pt-4">For Recruiters</h3>
                 <ul className="space-y-6">
                    <li className="flex items-start">
                       <span className="bg-indigo-500/20 p-2 rounded-lg mr-4 border border-indigo-500/30">
                          <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                       </span>
                       <div>
                          <h4 className="text-white font-bold mb-1">Advanced Sourcing Grid</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">Search via deep filters across experience, location, technology stack, and notice period.</p>
                       </div>
                    </li>
                    <li className="flex items-start">
                       <span className="bg-indigo-500/20 p-2 rounded-lg mr-4 border border-indigo-500/30">
                          <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                       </span>
                       <div>
                          <h4 className="text-white font-bold mb-1">1-Click Shortlisting</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">Save candidate profiles to your shortlisted roster instantly and download their data immediately.</p>
                       </div>
                    </li>
                    <li className="flex items-start">
                       <span className="bg-indigo-500/20 p-2 rounded-lg mr-4 border border-indigo-500/30">
                          <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                       </span>
                       <div>
                          <h4 className="text-white font-bold mb-1">Company Dashboard</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">Manage your pipelines, edit corporate parameters, and scale recruiting across your entire team.</p>
                       </div>
                    </li>
                 </ul>
                 <div className="mt-10">
                    <Link to="/login" className="inline-flex items-center text-indigo-400 font-semibold hover:text-indigo-300 transition-colors">Enter Recruiter Portal <FaArrowRight className="ml-2 text-xs" /></Link>
                 </div>
              </div>
           </div>
        </section>

        {/* CTA Bottom Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-32 mb-20 text-center">
           <div className="p-1 rounded-3xl bg-gradient-to-r from-blue-500/30 via-indigo-500/30 to-purple-500/30">
              <div className="bg-[#030712] rounded-[22px] py-16 px-8 relative overflow-hidden backdrop-blur-xl">
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-indigo-500/30 blur-[80px] rounded-full pointer-events-none"></div>
                 <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white relative z-10">Stop searching.<br/>Start hiring.</h2>
                 <p className="text-gray-400 mb-10 max-w-lg mx-auto relative z-10">
                   Join leading enterprises adopting One Step B. No credit card required to explore the dashboard.
                 </p>
                 <Link to="/signup" className="inline-flex justify-center items-center bg-white text-gray-950 hover:bg-gray-200 font-bold px-10 py-4 rounded-full transition-all shadow-xl hover:scale-105 relative z-10">
                    Create your free account
                 </Link>
              </div>
           </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 relative z-10 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
             <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                <FaUserTie className="text-white text-xs" />
             </div>
             <span className="text-lg font-bold text-white tracking-tight">One Step B</span>
          </div>
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} One Step B Technologies. All rights reserved.
          </p>
          <div className="flex space-x-8">
             <a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">Privacy</a>
             <a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">Terms</a>
             <a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">Security</a>
          </div>
        </div>
      </footer>

      {/* Inline styles for custom animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: trangrayX(0%); }
          100% { transform: trangrayX(-50%); }
        }
      `}} />
    </div>
  );
};

export default LandingPage;
