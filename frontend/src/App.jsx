import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import AddLead from "./pages/AddLead";
import LeadList from "./pages/LeadList";

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [editingLead, setEditingLead] = useState(null);

  const openAddLeadPage = () => {
    setEditingLead(null);
    setActivePage("addLead");
  };

  const openEditLeadPage = (lead) => {
    setEditingLead(lead);
    setActivePage("addLead");
  };

  const navItems = [
    { label: "Dashboard", page: "dashboard", onClick: () => setActivePage("dashboard") },
    { label: "All Leads", page: "leads", onClick: () => setActivePage("leads") },
    { label: "+ Add Lead", page: "addLead", onClick: openAddLeadPage },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-yellow-500 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-white text-xl font-bold">SolarLeads</h1>

          <div className="flex gap-3">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={item.onClick}
                className={`px-4 py-2 rounded font-medium text-sm ${
                  activePage === item.page
                    ? "bg-white text-yellow-600"
                    : "text-white hover:bg-yellow-400"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activePage === "dashboard" && <Dashboard setActivePage={setActivePage} />}

        {activePage === "leads" && <LeadList onEdit={openEditLeadPage} />}

        {activePage === "addLead" && (
          <AddLead
            editingLead={editingLead}
            onSuccess={() => {
              setEditingLead(null);
              setActivePage("leads");
            }}
            onCancelEdit={() => {
              setEditingLead(null);
              setActivePage("leads");
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;
