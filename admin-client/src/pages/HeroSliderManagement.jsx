import { useState, useEffect } from "react";
import axios from "../api/axios";

export default function HeroSliderManagement() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newSlide, setNewSlide] = useState({
    title: "",
    subtitle: "",
    link: "",
    image: "",
  });
  const [editingSlide, setEditingSlide] = useState(null);

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get("/admin/hero-slides");
        setSlides(data);
        setLoading(false);
      } catch (err) {
        setError(err.response && err.response.data.message ? err.response.data.message : err.message);
        setLoading(false);
      }
    };
    fetchSlides();
  }, []);

  const handleEditClick = (slide) => {
    setEditingSlide(slide);
    setNewSlide({
      title: slide.title,
      subtitle: slide.subtitle,
      link: slide.link,
      image: slide.imageUrl,
    });
  };

  const handleSubmitSlide = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', newSlide.title);
    formData.append('subtitle', newSlide.subtitle);
    formData.append('link', newSlide.link);
    if (newSlide.image instanceof File) {
      formData.append('image', newSlide.image);
    } else if (typeof newSlide.image === 'string') {
      formData.append('imageUrl', newSlide.image);
    }

    try {
      if (editingSlide) {
        // Update slide
        const { data } = await axios.put(`/admin/hero-slides/${editingSlide._id}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        setSlides(slides.map((s) => (s._id === editingSlide._id ? data : s)));
        setEditingSlide(null);
        alert("Slide updated successfully!");
      } else {
        // Add slide
        const { data } = await axios.post("/admin/hero-slides", formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        setSlides([...slides, data]);
        alert("Slide added successfully!");
      }
      setNewSlide({
        title: "",
        subtitle: "",
        link: "",
        image: "",
      });
    } catch (err) {
      console.error("Error saving slide:", err);
      alert(err.response && err.response.data.message ? err.response.data.message : err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this slide?")) {
      try {
        await axios.delete(`/admin/hero-slides/${id}`);
        setSlides(slides.filter((s) => s._id !== id));
      } catch (err) {
        console.error("Error deleting slide:", err);
        alert(err.response && err.response.data.message ? err.response.data.message : err.message);
      }
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        Hero Slider Management
      </h2>

      {/* Add/Edit Slide Form */}
      <form
        onSubmit={handleSubmitSlide}
        className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow space-y-4"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {editingSlide ? "Edit Slide" : "Add New Slide"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Title"
            value={newSlide.title}
            onChange={(e) =>
              setNewSlide({ ...newSlide, title: e.target.value })
            }
            required
            className="border p-2 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
          <input
            type="text"
            placeholder="Subtitle"
            value={newSlide.subtitle}
            onChange={(e) =>
              setNewSlide({ ...newSlide, subtitle: e.target.value })
            }
            className="border p-2 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
          <input
            type="text"
            placeholder="Link (e.g., /products/new-collection)"
            value={newSlide.link}
            onChange={(e) =>
              setNewSlide({ ...newSlide, link: e.target.value })
            }
            className="border p-2 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setNewSlide({ ...newSlide, image: e.target.files[0] })
            }
            className="border p-2 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
        </div>
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
        >
          {editingSlide ? "Update Slide" : "Add Slide"}
        </button>
        {editingSlide && (
          <button
            type="button"
            onClick={() => {
              setEditingSlide(null);
              setNewSlide({
                title: "",
                subtitle: "",
                link: "",
                image: "",
              });
            }}
            className="ml-4 bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded"
          >
            Cancel Edit
          </button>
        )}
      </form>

      {/* Slides Table */}
      {loading ? (
        <p>Loading slides...</p>
      ) : error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : (
        <div className="overflow-x-auto bg-white dark:bg-gray-900 shadow rounded-lg">
          <table className="min-w-full">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-4 py-2">Image</th>
                <th className="px-4 py-2">Title</th>
                <th className="px-4 py-2">Subtitle</th>
                <th className="px-4 py-2">Link</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {slides.length > 0 ? (
                slides.map((slide) => (
                  <tr
                    key={slide._id}
                    className="border-b bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-100 hover:dark:bg-gray-700 transition"
                  >
                    <td className="px-4 py-2">
                      <img
                        src={slide.imageUrl}
                        alt={slide.title}
                        className="w-16 h-16 object-cover rounded"
                      />
                    </td>
                    <td className="px-4 py-2">{slide.title}</td>
                    <td className="px-4 py-2">{slide.subtitle}</td>
                    <td className="px-4 py-2">{slide.link}</td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => handleDelete(slide._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded mr-2"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => handleEditClick(slide)}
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
                    colSpan="5"
                    className="text-center py-4 text-gray-700 dark:text-gray-300"
                  >
                    No slides found.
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
