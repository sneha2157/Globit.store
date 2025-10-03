import { useState, useEffect } from 'react';
import axios from '../api/axios';

export default function ProductSectionManagement() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newSectionTitle, setNewSectionTitle] = useState('');
  const [editingSection, setEditingSection] = useState(null); // { _id, title }

  const fetchSections = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/product-sections/admin');
      setSections(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSections();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/product-sections', { title: newSectionTitle });
      setSections([...sections, data]);
      setNewSectionTitle('');
      alert('Section created!');
    } catch (err) {
      alert('Failed to create section: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure? This will not delete the products themselves.')) {
      try {
        await axios.delete(`/product-sections/${id}`);
        setSections(sections.filter(s => s._id !== id));
      } catch (err) {
        alert('Failed to delete section: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put(`/product-sections/${editingSection._id}`, { title: editingSection.title });
      setSections(sections.map(s => s._id === editingSection._id ? data : s));
      setEditingSection(null);
      alert('Section updated!');
    } catch (err) {
      alert('Failed to update section: ' + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <p>Loading sections...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Product Section Management</h2>

      {/* Create Section Form */}
      <form onSubmit={handleCreate} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow space-y-4">
        <h3 className="text-lg font-semibold">Create New Section</h3>
        <div className="flex items-center gap-4">
          <input 
            type="text" 
            placeholder="New section title..." 
            value={newSectionTitle}
            onChange={(e) => setNewSectionTitle(e.target.value)}
            required
            className="border p-2 rounded w-full"
          />
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded">Create</button>
        </div>
      </form>

      {/* Sections List */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Existing Sections</h3>
        <div className="space-y-2">
          {sections.map(section => (
            <div key={section._id} className="flex items-center justify-between p-2 border rounded">
              {editingSection && editingSection._id === section._id ? (
                <form onSubmit={handleUpdate} className="flex-grow flex gap-2">
                  <input 
                    type="text"
                    value={editingSection.title}
                    onChange={(e) => setEditingSection({...editingSection, title: e.target.value})}
                    className="border p-1 rounded w-full"
                  />
                  <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">Save</button>
                  <button type="button" onClick={() => setEditingSection(null)} className="bg-gray-500 text-white px-3 py-1 rounded">Cancel</button>
                </form>
              ) : (
                <span className="font-medium">{section.title}</span>
              )}
              <div>
                <button onClick={() => setEditingSection({ _id: section._id, title: section.title })} className="bg-yellow-500 text-white px-3 py-1 rounded mr-2">Rename</button>
                <button onClick={() => handleDelete(section._id)} className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
