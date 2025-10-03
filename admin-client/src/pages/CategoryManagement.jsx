import { useState, useEffect } from "react";
import axios from "../api/axios";

export default function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newCategory, setNewCategory] = useState({
    name: "",
    description: "",
  });
  const [editingCategory, setEditingCategory] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get("/admin/categories");
        setCategories(data);
        setLoading(false);
      } catch (err) {
        setError(err.response && err.response.data.message ? err.response.data.message : err.message);
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const handleEditClick = (category) => {
    setEditingCategory(category);
    setNewCategory({
      name: category.name,
      description: category.description,
    });
  };

  const handleSubmitCategory = async (e) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        // Update category
        const { data } = await axios.put(`/admin/categories/${editingCategory._id}`, newCategory);
        setCategories(categories.map((c) => (c._id === editingCategory._id ? data : c)));
        setEditingCategory(null);
        alert("Category updated successfully!");
      } else {
        // Add category
        const { data } = await axios.post("/admin/categories", newCategory);
        setCategories([...categories, data]);
        alert("Category added successfully!");
      }
      setNewCategory({
        name: "",
        description: "",
      });
    } catch (err) {
      console.error("Error saving category:", err);
      alert(err.response && err.response.data.message ? err.response.data.message : err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await axios.delete(`/admin/categories/${id}`);
        setCategories(categories.filter((c) => c._id !== id));
      } catch (err) {
        console.error("Error deleting category:", err);
        alert(err.response && err.response.data.message ? err.response.data.message : err.message);
      }
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        Category Management
      </h2>

      {/* Add/Edit Category Form */}
      <form
        onSubmit={handleSubmitCategory}
        className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow space-y-4"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {editingCategory ? "Edit Category" : "Add New Category"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Category Name"
            value={newCategory.name}
            onChange={(e) =>
              setNewCategory({ ...newCategory, name: e.target.value })
            }
            required
            className="border p-2 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
          <input
            type="text"
            placeholder="Description"
            value={newCategory.description}
            onChange={(e) =>
              setNewCategory({ ...newCategory, description: e.target.value })
            }
            className="border p-2 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
        </div>
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
        >
          {editingCategory ? "Update Category" : "Add Category"}
        </button>
        {editingCategory && (
          <button
            type="button"
            onClick={() => {
              setEditingCategory(null);
              setNewCategory({
                name: "",
                description: "",
              });
            }}
            className="ml-4 bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded"
          >
            Cancel Edit
          </button>
        )}
      </form>

      {/* Categories Table */}
      {loading ? (
        <p>Loading categories...</p>
      ) : error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : (
        <div className="overflow-x-auto bg-white dark:bg-gray-900 shadow rounded-lg">
          <table className="min-w-full">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Description</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.length > 0 ? (
                categories.map((category) => (
                  <tr
                    key={category._id}
                    className="border-b bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-100 hover:dark:bg-gray-700 transition"
                  >
                    <td className="px-4 py-2">{category.name}</td>
                    <td className="px-4 py-2">{category.description}</td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => handleDelete(category._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded mr-2"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => handleEditClick(category)}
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
                    No categories found.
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
