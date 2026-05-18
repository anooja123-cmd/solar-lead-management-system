import { useEffect, useState } from "react";
import { createLead, updateLead } from "../utils/api";
import { propertyTypes, sources } from "../utils/constants";

const emptyForm = {
  fullName: "",
  phone: "",
  email: "",
  location: "",
  propertyType: "",
  systemSize: "",
  source: "",
};

const inputClass =
  "w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400";

function AddLead({ editingLead, onSuccess, onCancelEdit }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (editingLead) {
      setForm({
        fullName: editingLead.fullName,
        phone: editingLead.phone,
        email: editingLead.email,
        location: editingLead.location,
        propertyType: editingLead.propertyType,
        systemSize: editingLead.systemSize,
        source: editingLead.source,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingLead]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.fullName.trim()) newErrors.fullName = "Full name is required.";

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Phone must be exactly 10 digits.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!form.location.trim()) newErrors.location = "Location is required.";
    if (!form.propertyType) newErrors.propertyType = "Select a property type.";

    if (!form.systemSize) {
      newErrors.systemSize = "System size is required.";
    } else if (form.systemSize < 1 || form.systemSize > 100) {
      newErrors.systemSize = "System size must be between 1 and 100 kW.";
    }

    if (!form.source) newErrors.source = "Select a source.";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      if (editingLead) {
        await updateLead(editingLead._id, form);
        setSuccessMsg("Lead updated successfully! Redirecting...");
      } else {
        await createLead({ ...form, status: "New Lead" });
        setSuccessMsg("Lead added successfully! Redirecting...");
      }

      setTimeout(() => {
        onSuccess();
      }, 1000);
    } catch (err) {
      console.error("Error saving lead:", err);
      setErrors({ general: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {editingLead ? "Edit Lead" : "Add New Lead"}
      </h2>

      {successMsg && (
        <div className="mb-4 bg-green-100 text-green-700 px-4 py-3 rounded">
          {successMsg}
        </div>
      )}

      {errors.general && (
        <div className="mb-4 bg-red-100 text-red-700 px-4 py-3 rounded">
          {errors.general}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow p-6 space-y-5"
      >
        <FormInput
          label="Full Name"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          placeholder="e.g. Rajesh Kumar"
          error={errors.fullName}
        />

        <FormInput
          label="Phone Number"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="10-digit number"
          maxLength={10}
          error={errors.phone}
        />

        <FormInput
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="e.g. rajesh@example.com"
          error={errors.email}
        />

        <FormInput
          label="Location / City"
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="e.g. Kochi"
          error={errors.location}
        />

        <FormSelect
          label="Property Type"
          name="propertyType"
          value={form.propertyType}
          onChange={handleChange}
          error={errors.propertyType}
          placeholder="-- Select Property Type --"
          options={propertyTypes}
        />

        <FormInput
          label="Estimated System Size (kW)"
          name="systemSize"
          type="number"
          value={form.systemSize}
          onChange={handleChange}
          placeholder="1 to 100 kW"
          min={1}
          max={100}
          error={errors.systemSize}
        />

        <FormSelect
          label="Source"
          name="source"
          value={form.source}
          onChange={handleChange}
          error={errors.source}
          placeholder="-- Select Source --"
          options={sources}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg transition disabled:opacity-60"
        >
          {loading ? "Submitting..." : editingLead ? "Update Lead" : "Add Lead"}
        </button>

        {editingLead && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="w-full border border-gray-300 text-gray-600 hover:bg-gray-50 font-semibold py-2 px-4 rounded-lg transition"
          >
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  );
}

function FormInput({ label, name, value, onChange, error, type = "text", ...rest }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} <span className="text-red-500">*</span>
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={`${inputClass} ${error ? "border-red-400" : "border-gray-300"}`}
        {...rest}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

function FormSelect({ label, name, value, onChange, error, placeholder, options }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} <span className="text-red-500">*</span>
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`${inputClass} ${error ? "border-red-400" : "border-gray-300"}`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

export default AddLead;
