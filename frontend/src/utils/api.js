const BASE_URL = "http://localhost:5000/api";

const request = async (url, options) => {
  const res = await fetch(`${BASE_URL}${url}`, options);
  return res.json();
};

export const getAllLeads = async () => {
  return request("/leads");
};

export const createLead = async (leadData) => {
  return request("/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(leadData),
  });
};

export const updateLeadStatus = async (id, status) => {
  return request(`/leads/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
};

export const updateLead = async (id, leadData) => {
  return request(`/leads/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(leadData),
  });
};

export const deleteLead = async (id) => {
  return request(`/leads/${id}`, {
    method: "DELETE",
  });
};
