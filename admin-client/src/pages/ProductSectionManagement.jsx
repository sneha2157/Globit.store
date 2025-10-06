import { useState, useEffect } from 'react';
import axios from '../api/axios';

export default function ProductSectionManagement() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newSectionTitle, setNewSectionTitle] = useState('');
  const [editingSection, setEditingSection] = useState(null); // { _id, title }
  const [pages, setPages] = useState([
    { _id: 'home', title: 'Home' },
    { _id: 'home-decor', title: 'Home Decor' },
    { _id: 'mobile-accessories', title: 'Mobile Accessories' },
  ]);
  const [selectedPages, setSelectedPages] = useState([]);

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
      const { data } = await axios.post('/product-sections', { title: newSectionTitle, pages: selectedPages });
      setSections([...sections, data]);
      setNewSectionTitle('');
      setSelectedPages([]); // Clear selected pages
      alert('Section created!');
    } catch (err) {
      alert('Failed to create section: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (id) => {
    console.log('Deleting section:', id);
    if (window.confirm('Are you sure? This will not delete the products themselves.')) {
      try {
        await axios.delete(`/product-sections/${id}`);
        setSections(sections.filter(s => s._id !== id));
        console.log('Section deleted successfully');
      } catch (err) {
        console.error('Delete error:', err);
        alert('Failed to delete section: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    console.log('Updating section:', editingSection);
    try {
      const { data } = await axios.put(`/product-sections/${editingSection._id}`, { title: editingSection.title, pages: selectedPages });
      setSections(sections.map(s => s._id === editingSection._id ? data : s));
      setEditingSection(null);
      setSelectedPages([]); // Clear selected pages
      console.log('Section updated successfully');
      alert('Section updated!');
    } catch (err) {
      console.error('Update error:', err);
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
          <select multiple value={selectedPages} onChange={(e) => setSelectedPages(Array.from(e.target.selectedOptions, option => option.value))} className="border p-2 rounded w-full">
            {pages.map(page => <option key={page._id} value={page._id}>{page.title}</option>)}
          </select>
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded">Create</button>
        </div>
      </form>

      {/* Sections List */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Existing Sections</h3>
          <table className="min-w-full bg-white">
            <thead>
              <tr>
                <th className="py-2">Title</th>
                <th className="py-2">Associated Pages</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sections.map(section => {
                return (
                  <tr key={section._id} className="text-center">
                    <td className="py-2">{section.title}</td>
                    <td className="py-2">{section.pages && section.pages.length > 0 ? section.pages.map(pageId => pages.find(p => p._id === pageId)?.title || 'Unknown Page').join(', ') : 'None'}</td>
                    <td className="py-2">
                      <button onClick={() => { console.log('Editing section:', section); setEditingSection({ _id: section._id, title: section.title, pages: section.pages || [] }); setSelectedPages(section.pages || []); }} className="bg-yellow-500 text-white px-3 py-1 rounded mr-2">Rename</button>
                      <button onClick={() => handleDelete(section._id)} className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
      </div>

      {/* Edit Section Modal */}
      {editingSection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          {console.log('Rendering edit modal')}
          <div className="bg-white p-6 rounded-lg shadow-xl">
            <h3 className="text-lg font-semibold mb-4">Edit Section</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <input 
                type="text" 
                value={editingSection.title}
                onChange={(e) => setEditingSection({ ...editingSection, title: e.target.value })}
                required
                className="border p-2 rounded w-full"
              />
              <select multiple value={selectedPages} onChange={(e) => setSelectedPages(Array.from(e.target.selectedOptions, option => option.value))} className="border p-2 rounded w-full">
                {pages.map(page => <option key={page._id} value={page._id}>{page.title}</option>)}
              </select>
              <div className="flex justify-end gap-4">
                <button type="button" onClick={() => { setEditingSection(null); setSelectedPages([]); }} className="bg-gray-500 text-white px-4 py-2 rounded">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Update</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
