import { useState } from "react";
import { FaBuilding, FaMapMarkerAlt, FaGlobe, FaSearch } from "react-icons/fa";

const MOCK_CLIENTS = [
  {
    id: 1,
    name: "Tech Corp Inc.",
    industry: "Software & IT",
    headquarters: "San Francisco, CA",
    website: "https://techcorp.example.com",
    activeJobs: 12,
    details: "Tech Corp is a leading provider of cloud-native solutions, focusing on enterprise digital transformation.",
  },
  {
    id: 2,
    name: "Innovate Financial",
    industry: "Fintech",
    headquarters: "New York, NY",
    website: "https://innovatefin.example.com",
    activeJobs: 5,
    details: "Revolutionizing modern banking with AI-driven consumer insights and trading platforms.",
  },
  {
    id: 3,
    name: "HealthSync",
    industry: "Healthcare IT",
    headquarters: "Chicago, IL",
    website: "https://healthsync.example.com",
    activeJobs: 8,
    details: "Connecting patients and providers efficiently using interoperable health management systems.",
  },
];

const Clients = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredClients = MOCK_CLIENTS.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
          <p className="text-gray-500 text-sm mt-1">Manage partner companies and integrated clients.</p>
        </div>
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search clients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map((client) => (
          <div key={client.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-12 w-12 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 shrink-0">
                <FaBuilding className="text-xl" />
              </div>
              <div className="overflow-hidden">
                <h3 className="text-lg font-bold text-gray-900 truncate">{client.name}</h3>
                <span className="inline-block px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-semibold rounded mt-1">
                  {client.industry}
                </span>
              </div>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3 h-[60px]">
              {client.details}
            </p>

            <div className="space-y-2 mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center text-sm text-gray-600">
                <FaMapMarkerAlt className="w-5 text-gray-400" />
                <span className="ml-1 truncate">{client.headquarters}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <FaGlobe className="w-5 text-gray-400" />
                <a href={client.website} target="_blank" rel="noopener noreferrer" className="ml-1 truncate text-primary-600 hover:underline">
                  {client.website.replace("https://", "")}
                </a>
              </div>
            </div>

            <div className="mt-6">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Active Job Posts</span>
              <div className="text-2xl font-bold text-gray-900">{client.activeJobs}</div>
            </div>
          </div>
        ))}
        {filteredClients.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
            No clients found matching &quot;{searchTerm}&quot;
          </div>
        )}
      </div>
    </div>
  );
};

export default Clients;
