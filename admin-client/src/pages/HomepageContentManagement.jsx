import { useState, useEffect } from 'react';
import axios from '../api/axios';

export default function HomepageContentManagement() {
  const [content, setContent] = useState({ productSectionHeading: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/homepage-content');
        setContent(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContent((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put('/homepage-content', content);
      setContent(data);
      alert('Homepage content updated successfully!');
    } catch (err) {
      alert('Failed to update content: ' + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <p>Loading content...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        Homepage Content Management
      </h2>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow space-y-4">
        <div className="form-group">
          <label htmlFor="productSectionHeading" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Product Section Heading</label>
          <input 
            type="text" 
            name="productSectionHeading" 
            id="productSectionHeading" 
            value={content.productSectionHeading}
            onChange={handleChange} 
            className="border p-2.5 rounded w-full bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" 
          />
        </div>
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg">
          Save Content
        </button>
      </form>
    </div>
  );
}
