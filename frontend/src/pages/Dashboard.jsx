import { useEffect, useState } from "react";
import { getAllLeads } from "../utils/api";
import { statuses, statusColors } from "../utils/constants";

function Dashboard({ setActivePage }) {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchLeads() {
    try {
      const data = await getAllLeads();
      setLeads(data);
    } catch (err) {
      console.error("Error fetching leads:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchLeads();
  }, []);

  
  const totalLeads = leads.length;
  const wonLeads = leads.filter((l) => l.status === "Won").length;
  const conversionRate =
    totalLeads > 0 ? ((wonLeads / totalLeads) * 100).toFixed(1) : 0;

  const statusCounts = {};
  statuses.forEach((status) => {
    statusCounts[status] = 0;
  });
  leads.forEach((lead) => {
    if (statusCounts[lead.status] !== undefined) {
      statusCounts[lead.status]++;
    }
  });

  const recentLeads = [...leads]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500 text-lg">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h2>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-5 border-l-4 border-yellow-400">
          <p className="text-sm text-gray-500">Total Leads</p>
          <p className="text-3xl font-bold text-gray-800">{totalLeads}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-5 border-l-4 border-green-400">
          <p className="text-sm text-gray-500">Won Leads</p>
          <p className="text-3xl font-bold text-gray-800">{wonLeads}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-5 border-l-4 border-blue-400">
          <p className="text-sm text-gray-500">Conversion Rate</p>
          <p className="text-3xl font-bold text-gray-800">{conversionRate}%</p>
        </div>
      </div>

      {/* Status Breakdown */}
      <div className="bg-white rounded-lg shadow p-5 mb-8">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          Leads by Status
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Object.entries(statusCounts).map(([status, count]) => (
            <div
              key={status}
              className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3"
            >
              <span
                className={`text-xs font-medium px-2 py-1 rounded-full ${statusColors[status]}`}
              >
                {status}
              </span>
              <span className="text-xl font-bold text-gray-700">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Leads Table */}
      <div className="bg-white rounded-lg shadow p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-700">
            5 Most Recent Leads
          </h3>
          <button
            onClick={() => setActivePage("leads")}
            className="text-sm text-yellow-600 hover:underline"
          >
            View All →
          </button>
        </div>

        {recentLeads.length === 0 ? (
          <p className="text-gray-400 text-sm">No leads yet. Add your first lead!</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-left">
                  <th className="px-4 py-2 font-medium">Name</th>
                  <th className="px-4 py-2 font-medium">Location</th>
                  <th className="px-4 py-2 font-medium">Status</th>
                  <th className="px-4 py-2 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentLeads.map((lead) => (
                  <tr key={lead._id} className="border-t">
                    <td className="px-4 py-3 font-medium text-gray-800">
                      {lead.fullName}
                    </td>
                    <td className="px-4 py-3 text-gray-500">{lead.location}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium ${
                          statusColors[lead.status]
                        }`}
                      >
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-400">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
