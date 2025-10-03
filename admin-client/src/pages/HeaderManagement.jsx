import { useState, useEffect } from "react";
import axios from "../api/axios";

export default function HeaderManagement() {
  const [headers, setHeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newHeader, setNewHeader] = useState({
    text: "",
    link: "",
  });
  const [editingHeader, setEditingHeader] = useState(null);

  useEffect(() => {
    const fetchHeaders = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get("/admin/headers");
        setHeaders(data);
        setLoading(false);
      } catch (err) {
        setError(err.response && err.response.data.message ? err.response.data.message : err.message);
        setLoading(false);
      }
    };
    fetchHeaders();
  }, []);

  const handleEditClick = (header) => {
    setEditingHeader(header);
    setNewHeader({
      text: header.text,
      link: header.link,
    });
  };

  const handleSubmitHeader = async (e) => {
    e.preventDefault();
    try {
      if (editingHeader) {
        // Update header
        const { data } = await axios.put(`/admin/headers/${editingHeader._id}`, newHeader);
        setHeaders(headers.map((h) => (h._id === editingHeader._id ? data : h)));
        setEditingHeader(null);
        alert("Header updated successfully!");
      } else {
        // Add header
        const { data } = await axios.post("/admin/headers", newHeader);
        setHeaders([...headers, data]);
        alert("Header added successfully!");
      }
      setNewHeader({
        text: "",
        link: "",
      });
    } catch (err) {
      console.error("Error saving header:", err);
      alert(err.response && err.response.data.message ? err.response.data.message : err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this header?")) {
      try {
        await axios.delete(`/admin/headers/${id}`);
        setHeaders(headers.filter((h) => h._id !== id));
      } catch (err) {
        console.error("Error deleting header:", err);
        alert(err.response && err.response.data.message ? err.response.data.message : err.message);
      }
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        Header Management
      </h2>

      {/* Add/Edit Header Form */}
      <form
        onSubmit={handleSubmitHeader}
        className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow space-y-4"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {editingHeader ? "Edit Header" : "Add New Header"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Header Text"
            value={newHeader.text}
            onChange={(e) =>
              setNewHeader({ ...newHeader, text: e.target.value })
            }
            required
            className="border p-2 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
          <input
            type="text"
            placeholder="Link URL"
            value={newHeader.link}
            onChange={(e) =>
              setNewHeader({ ...newHeader, link: e.target.value })
            }
            className="border p-2 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
        </div>
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
        >
          {editingHeader ? "Update Header" : "Add Header"}
        </button>
        {editingHeader && (
          <button
            type="button"
            onClick={() => {
              setEditingHeader(null);
              setNewHeader({
                text: "",
                link: "",
              });
            }}
            className="ml-4 bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded"
          >
            Cancel Edit
          </button>
        )}
      </form>

      {/* Headers Table */}
      {loading ? (
        <p>Loading headers...</p>
      ) : error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : (
        <div className="overflow-x-auto bg-white dark:bg-gray-900 shadow rounded-lg">
          <table className="min-w-full">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-4 py-2">Text</th>
                <th className="px-4 py-2">Link</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {headers.length > 0 ? (
                headers.map((header) => (
                  <tr
                    key={header._id}
                    className="border-b bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-100 hover:dark:bg-gray-700 transition"
                  >
                    <td className="px-4 py-2">{header.text}</td>
                    <td className="px-4 py-2">{header.link}</td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => handleDelete(header._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded mr-2"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => handleEditClick(header)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="3"
                    className="text-center py-4 text-gray-700 dark:text-gray-300"
                  >
                    No headers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
