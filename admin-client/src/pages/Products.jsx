import { useState, useEffect } from "react";
import axios from "../api/axios"; // Our configured axios instance

const Products = () => {
  const [products, setProducts] = useState([]);
  const [allSections, setAllSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for the form
  const [newProduct, setNewProduct] = useState({
    name: "", category: "Home Decor", price: "", originalPrice: "", specialTag: "",
    countInStock: "", description: "", policy: "", images: [], video: null,
  });
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedSections, setSelectedSections] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [videoPreview, setVideoPreview] = useState(null);
  const [selectedPage, setSelectedPage] = useState('');

  const pages = [
    { _id: 'home', title: 'Home' },
    { _id: 'home-decor', title: 'Home Decor' },
    { _id: 'mobile-accessories', title: 'Mobile Accessories' },
  ];

  const fetchData = async () => {
    try {
      setLoading(true);
      const [productsRes, sectionsRes] = await Promise.all([
        axios.get("/admin/products"),
        axios.get("/product-sections/admin"),
      ]);
      setProducts(productsRes.data);
      setAllSections(sectionsRes.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name,
      category: product.category || "Home Decor",
      price: product.price,
      originalPrice: product.originalPrice || "",
      specialTag: product.specialTag || "",
      countInStock: product.countInStock,
      description: product.description || "",
      policy: product.policy || "",
      images: product.images || [],
      video: product.video || null,
    });
    const currentSections = allSections
      .filter(section => section.products.some(p => p._id === product._id))
      .map(section => section._id);
    setSelectedSections(currentSections);
    setImagePreviews(product.images.map(img => `http://localhost:5000${img}`));
    setVideoPreview(product.video ? `http://localhost:5000${product.video}` : null);
    // Also set the selected page if possible (assuming a product belongs to sections of a single page)
    const section = allSections.find(s => s.products.some(p => p._id === product._id));
    if (section && section.pages.length > 0) {
      setSelectedPage(section.pages[0]);
    }
  };

  const resetForm = () => {
    setEditingProduct(null);
    setNewProduct({
      name: "", price: "", originalPrice: "", specialTag: "",
      countInStock: "", description: "", policy: "", images: [], video: null,
    });
    setSelectedSections([]);
    setImagePreviews([]);
    setVideoPreview(null);
    setSelectedPage('');
  };

  const handleSubmitProduct = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(newProduct).forEach(key => {
      if (key !== 'images' && key !== 'video') {
        formData.append(key, newProduct[key]);
      }
    });

    const imageFiles = Array.from(newProduct.images).filter(img => img instanceof File);
    if (imageFiles.length > 0) {
      imageFiles.forEach(img => formData.append('images', img));
    }
    if (newProduct.video && newProduct.video instanceof File) {
      formData.append('video', newProduct.video);
    }

    try {
      let savedProduct;
      if (editingProduct) {
        const { data } = await axios.put(`/admin/products/${editingProduct._id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        savedProduct = data;
        alert("Product updated successfully!");
      } else {
        const { data } = await axios.post("/admin/products", formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        savedProduct = data;
        alert("Product added successfully!");
      }

      const originalSections = editingProduct ? allSections
        .filter(section => section.products.some(p => p._id === editingProduct._id))
        .map(section => section._id) : [];
      const sectionsToAdd = selectedSections.filter(sId => !originalSections.includes(sId));
      const sectionsToRemove = originalSections.filter(sId => !selectedSections.includes(sId));

      await Promise.all([
        ...sectionsToAdd.map(sectionId => axios.put(`/product-sections/${sectionId}/products`, { productId: savedProduct._id, action: 'add' })),
        ...sectionsToRemove.map(sectionId => axios.put(`/product-sections/${sectionId}/products`, { productId: savedProduct._id, action: 'remove' }))
      ]);

      resetForm();
      fetchData();
    } catch (err) {
      alert(`Error saving product: ${err.response?.data?.message || err.message}`);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await axios.delete(`/admin/products/${id}`);
        fetchData();
      } catch (err) {
        alert(err.response?.data?.message || err.message);
      }
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Products Management</h2>
      <form onSubmit={handleSubmitProduct} className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow space-y-4">
        <h3 className="text-lg font-semibold">{editingProduct ? "Edit Product" : "Add New Product"}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} required className="border p-2 rounded" />
          <select value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} className="border p-2 rounded" required>
            <option value="">Select Category</option>
            <option value="Home Decor">Home Decor</option>
            <option value="Mobile Accessories">Mobile Accessories</option>
          </select>
          <input type="number" placeholder="Price" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} required className="border p-2 rounded" />
          <input type="number" placeholder="Original Price" value={newProduct.originalPrice} onChange={(e) => setNewProduct({ ...newProduct, originalPrice: e.target.value })} className="border p-2 rounded" />
          <input type="text" placeholder="Special Tag" value={newProduct.specialTag} onChange={(e) => setNewProduct({ ...newProduct, specialTag: e.target.value })} className="border p-2 rounded" />
          <input type="number" placeholder="Stock" value={newProduct.countInStock} onChange={(e) => setNewProduct({ ...newProduct, countInStock: e.target.value })} required className="border p-2 rounded" />
          <div className="col-span-2">
            <label className="block text-sm font-medium">Page</label>
            <select
              value={selectedPage}
              onChange={(e) => setSelectedPage(e.target.value)}
              className="border p-2 rounded w-full"
            >
              <option value="">Select a Page</option>
              {pages.map(page => <option key={page._id} value={page._id}>{page.title}</option>)}
            </select>
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium">Product Sections</label>
            <select
              multiple
              value={selectedSections}
              onChange={(e) => setSelectedSections(Array.from(e.target.selectedOptions, option => option.value))}
              className="border p-2 rounded w-full h-32"
              disabled={!selectedPage}
            >
              {allSections
                .filter(section => section.pages.includes(selectedPage))
                .map(section => <option key={section._id} value={section._id}>{section.title}</option>)}
            </select>
          </div>
          <textarea placeholder="Description" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} className="border p-2 rounded col-span-2" />
          <textarea placeholder="Policy" value={newProduct.policy} onChange={(e) => setNewProduct({ ...newProduct, policy: e.target.value })} className="border p-2 rounded col-span-2" />
          <div className="col-span-2">
            <label className="block text-sm font-medium">Images</label>
            <input type="file" accept="image/*" multiple onChange={(e) => { const files = Array.from(e.target.files); setNewProduct({ ...newProduct, images: files }); setImagePreviews(files.map(f => URL.createObjectURL(f))); }} className="border p-2 rounded w-full" />
            <div className="mt-2 flex flex-wrap gap-2">
              {imagePreviews.map((p, i) => <img key={i} src={p} alt={`Preview ${i}`} className="w-24 h-24 object-cover rounded" />)}
            </div>
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium">Video</label>
            <input type="file" accept="video/*" onChange={(e) => { const f = e.target.files[0]; setNewProduct({ ...newProduct, video: f }); if(f) setVideoPreview(URL.createObjectURL(f)); }} className="border p-2 rounded w-full" />
            {videoPreview && <div className="mt-2"><video src={videoPreview} controls className="w-full max-w-xs rounded"></video></div>}
          </div>
        </div>
        <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded">{editingProduct ? "Update Product" : "Add Product"}</button>
        {editingProduct && <button type="button" onClick={resetForm} className="ml-4 bg-gray-500 text-white px-4 py-2 rounded">Cancel</button>}
      </form>

      {loading ? <p>Loading...</p> : error ? <p className="text-red-500">Error: {error}</p> : (
        <div className="overflow-x-auto bg-white dark:bg-gray-900 shadow rounded-lg">
          <table className="min-w-full">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-4 py-2">Image</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Category</th>
                <th className="px-4 py-2">Price</th>
                <th className="px-4 py-2">Stock</th>
                <th className="px-4 py-2">Sections</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id} className="border-b hover:bg-gray-100 dark:hover:bg-gray-700">
                  <td className="px-4 py-2">
                    {product.images && product.images.length > 0 ? <img src={`http://localhost:5000${product.images[0]}`} alt={product.name} className="w-16 h-16 object-cover rounded" /> : <div className="w-16 h-16 bg-gray-200 rounded" />}
                  </td>
                  <td className="px-4 py-2">{product.name}</td>
                  <td className="px-4 py-2">{product.category}</td>
                  <td className="px-4 py-2">₹{product.price}</td>
                  <td className="px-4 py-2">{product.countInStock}</td>
                  <td className="px-4 py-2">{allSections.filter(s => s.products.some(p => p._id === product._id)).map(s => s.title).join(', ') || 'None'}</td>
                  <td className="px-4 py-2">
                    <button onClick={() => handleEditClick(product)} className="bg-blue-500 text-white px-3 py-1 rounded mr-2">Edit</button>
                    <button onClick={() => handleDelete(product._id)} className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Products;
