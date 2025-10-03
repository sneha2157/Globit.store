import { useState, useEffect } from 'react';
import axios from '../api/axios';

export default function ContactManagement() {
  const [details, setDetails] = useState({
    email: [],
    phone: [],
    address: '',
    facebook: '',
    twitter: '',
    instagram: '',
    linkedin: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/contact-details');
        // Ensure email and phone are arrays for backward compatibility
        if (data && !Array.isArray(data.email)) {
          data.email = [data.email || ''];
        }
        if (data && !Array.isArray(data.phone)) {
          data.phone = [data.phone || ''];
        }
        setDetails(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };
    fetchDetails();
  }, []);

  // Generic handler for simple text inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
  };

  // Handlers for dynamic email/phone arrays
  const handleArrayChange = (e, index, field) => {
    const newValues = [...details[field]];
    newValues[index] = e.target.value;
    setDetails(prev => ({ ...prev, [field]: newValues }));
  };

  const addArrayItem = (field) => {
    setDetails(prev => ({ ...prev, [field]: [...prev[field], ''] }));
  };

  const removeArrayItem = (index, field) => {
    const newValues = details[field].filter((_, i) => i !== index);
    setDetails(prev => ({ ...prev, [field]: newValues }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put('/contact-details', details);
      setDetails(data);
      alert('Contact details updated successfully!');
    } catch (err) {
      alert('Failed to update details: ' + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <p>Loading contact details...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        Contact Details Management
      </h2>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow space-y-6">
        
        {/* Email addresses */}
        <div className="form-group">
          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Email Addresses</label>
          {details.email.map((email, index) => (
            <div key={index} className="flex items-center mb-2">
              <input type="email" value={email} onChange={(e) => handleArrayChange(e, index, 'email')} className="border p-2.5 rounded w-full bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
              <button type="button" onClick={() => removeArrayItem(index, 'email')} className="ml-2 bg-red-600 text-white px-3 py-1 rounded">Remove</button>
            </div>
          ))}
          <button type="button" onClick={() => addArrayItem('email')} className="mt-2 bg-green-600 text-white px-4 py-2 rounded">Add Email</button>
        </div>

        {/* Phone numbers */}
        <div className="form-group">
          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Phone Numbers</label>
          {details.phone.map((phone, index) => (
            <div key={index} className="flex items-center mb-2">
              <input type="text" value={phone} onChange={(e) => handleArrayChange(e, index, 'phone')} className="border p-2.5 rounded w-full bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
              <button type="button" onClick={() => removeArrayItem(index, 'phone')} className="ml-2 bg-red-600 text-white px-3 py-1 rounded">Remove</button>
            </div>
          ))}
          <button type="button" onClick={() => addArrayItem('phone')} className="mt-2 bg-green-600 text-white px-4 py-2 rounded">Add Phone</button>
        </div>

        {/* Address */}
        <div className="form-group">
          <label htmlFor="address" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Address</label>
          <textarea name="address" id="address" value={details.address} onChange={handleChange} rows="3" className="border p-2.5 rounded w-full bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"></textarea>
        </div>

        {/* Social Media */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="form-group">
            <label htmlFor="facebook" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Facebook URL</label>
            <input type="text" name="facebook" id="facebook" value={details.facebook} onChange={handleChange} className="border p-2.5 rounded w-full bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
          </div>
          <div className="form-group">
            <label htmlFor="twitter" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Twitter URL</label>
            <input type="text" name="twitter" id="twitter" value={details.twitter} onChange={handleChange} className="border p-2.5 rounded w-full bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
          </div>
          <div className="form-group">
            <label htmlFor="instagram" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Instagram URL</label>
            <input type="text" name="instagram" id="instagram" value={details.instagram} onChange={handleChange} className="border p-2.5 rounded w-full bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
          </div>
          <div className="form-group">
            <label htmlFor="linkedin" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">LinkedIn URL</label>
            <input type="text" name="linkedin" id="linkedin" value={details.linkedin} onChange={handleChange} className="border p-2.5 rounded w-full bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
          </div>
        </div>

        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg">
          Save Details
        </button>
      </form>
    </div>
  );
}