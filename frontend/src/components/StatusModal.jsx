import { useState } from "react";
import { statuses } from "../utils/constants";

function StatusModal({ lead, onUpdate, onClose }) {
  const [selected, setSelected] = useState(lead.status);

  return (
    
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
        <h3 className="text-lg font-bold text-gray-800 mb-1">Update Status</h3>
        <p className="text-sm text-gray-500 mb-4">
          Lead: <strong>{lead.fullName}</strong>
        </p>

        {/* Status options */}
        <div className="space-y-2 mb-5">
          {statuses.map((status) => (
            <label
              key={status}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="radio"
                name="status"
                value={status}
                checked={selected === status}
                onChange={() => setSelected(status)}
                className="accent-yellow-500"
              />
              <span className="text-sm text-gray-700">{status}</span>
            </label>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => onUpdate(lead._id, selected)}
            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-lg text-sm"
          >
            Save
          </button>
          <button
            onClick={onClose}
            className="flex-1 border border-gray-300 text-gray-600 hover:bg-gray-50 font-semibold py-2 rounded-lg text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default StatusModal;
