import { useEffect, useState } from "react";
import { getAllLeads, updateLeadStatus, deleteLead } from "../utils/api";
import StatusModal from "../components/StatusModal";
import { statuses, statusColors } from "../utils/constants";

function LeadList({ onEdit }) {
  const [leads, setLeads] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);


  const [filterStatus, setFilterStatus] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  const [filterFrom, setFilterFrom] = useState("");
  const [filterTo, setFilterTo] = useState("");

  
  const [viewLead, setViewLead] = useState(null);
  const [selectedLead, setSelectedLead] = useState(null);
  const [showModal, setShowModal] = useState(false);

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

  function applyFilters() {
    let result = [...leads];

    if (filterStatus) {
      result = result.filter((lead) => lead.status === filterStatus);
    }

    if (filterLocation) {
      result = result.filter((lead) =>
        lead.location.toLowerCase().includes(filterLocation.toLowerCase())
      );
    }

    if (filterFrom) {
      result = result.filter(
        (lead) => new Date(lead.createdAt) >= new Date(filterFrom)
      );
    }

    if (filterTo) {
      result = result.filter(
        (lead) => new Date(lead.createdAt) <= new Date(filterTo + "T23:59:59")
      );
    }

    setFiltered(result);
  }

  useEffect(() => {
    fetchLeads();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [leads, filterStatus, filterLocation, filterFrom, filterTo]);

  const clearFilters = () => {
    setFilterStatus("");
    setFilterLocation("");
    setFilterFrom("");
    setFilterTo("");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) return;

    try {
      await deleteLead(id);
      setLeads(leads.filter((lead) => lead._id !== id));

      if (viewLead && viewLead._id === id) {
        setViewLead(null);
      }
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await updateLeadStatus(id, newStatus);

      setLeads(
        leads.map((lead) =>
          lead._id === id ? { ...lead, status: newStatus } : lead
        )
      );

      setShowModal(false);
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500 text-lg">
        Loading leads...
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">All Leads</h2>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <p className="text-sm font-semibold text-gray-600 mb-3">
          Filter Leads
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <option value="">All Statuses</option>
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Location
            </label>
            <input
              type="text"
              placeholder="Search by location..."
              value={filterLocation}
              onChange={(e) => setFilterLocation(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              From Date
            </label>
            <input
              type="date"
              value={filterFrom}
              onChange={(e) => setFilterFrom(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              To Date
            </label>
            <input
              type="date"
              value={filterTo}
              onChange={(e) => setFilterTo(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>
        </div>

        {(filterStatus || filterLocation || filterFrom || filterTo) && (
          <button
            onClick={clearFilters}
            className="mt-3 text-sm text-red-500 hover:underline"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-10 text-center text-gray-400">
          No leads found.
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-left">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Phone</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Location</th>
                <th className="px-4 py-3 font-medium">Property</th>
                <th className="px-4 py-3 font-medium">Size (kW)</th>
                <th className="px-4 py-3 font-medium">Source</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((lead) => (
                <tr key={lead._id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {lead.fullName}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{lead.phone}</td>
                  <td className="px-4 py-3 text-gray-600">{lead.email}</td>
                  <td className="px-4 py-3 text-gray-600">{lead.location}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {lead.propertyType}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{lead.systemSize}</td>
                  <td className="px-4 py-3 text-gray-600">{lead.source}</td>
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
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setViewLead(lead)}
                        className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                      >
                        View
                      </button>

                      <button
                        onClick={() => onEdit(lead)}
                        className="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          setSelectedLead(lead);
                          setShowModal(true);
                        }}
                        className="text-xs bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                      >
                        Update
                      </button>

                      <button
                        onClick={() => handleDelete(lead._id)}
                        className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="text-xs text-gray-400 px-4 py-3">
            Showing {filtered.length} of {leads.length} leads
          </p>
        </div>
      )}

      {/* View Lead Details */}
      {viewLead && (
        <div className="mt-6 bg-white rounded-lg shadow p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Lead Details</h3>
            <button
              onClick={() => setViewLead(null)}
              className="text-sm text-red-500 hover:underline"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
            <p>
              <strong>Name:</strong> {viewLead.fullName}
            </p>
            <p>
              <strong>Phone:</strong> {viewLead.phone}
            </p>
            <p>
              <strong>Email:</strong> {viewLead.email}
            </p>
            <p>
              <strong>Location:</strong> {viewLead.location}
            </p>
            <p>
              <strong>Property:</strong> {viewLead.propertyType}
            </p>
            <p>
              <strong>System Size:</strong> {viewLead.systemSize} kW
            </p>
            <p>
              <strong>Source:</strong> {viewLead.source}
            </p>
            <p>
              <strong>Status:</strong> {viewLead.status}
            </p>
          </div>
        </div>
      )}

      {/* Status Update Modal */}
      {showModal && selectedLead && (
        <StatusModal
          lead={selectedLead}
          onUpdate={handleUpdateStatus}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

export default LeadList;
