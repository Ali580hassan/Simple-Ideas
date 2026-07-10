"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [ideas, setIdeas] = useState([]);
  const [activeImageUrl, setActiveImageUrl] = useState(null); // Controls the modal

  const [form, setForm] = useState({
    title: "",
    description: "",
    image: null,
  });

  const getIdeas = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/ideas");
      setIdeas(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getIdeas();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    setForm({
      ...form,
      image: e.target.files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description)
      return alert("Please fill out all fields");

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    if (form.image) {
      formData.append("image", form.image);
    }

    try {
      await axios.post("http://localhost:5000/api/ideas", formData);
      setForm({ title: "", description: "", image: null });
      // Reset the file input visually
      document.getElementById("file-upload").value = "";
      getIdeas();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            Idea Board
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Pin your creative thoughts and visual inspirations below.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-12">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Share a New Idea
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title
              </label>
              <input
                type="text"
                name="title"
                placeholder="Give your idea a catchy name..."
                value={form.title}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition text-gray-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                name="description"
                rows="3"
                placeholder="Describe your thoughts in detail..."
                value={form.description}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition text-gray-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cover Image
              </label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <svg
                      className="w-8 h-8 mb-3 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                    <p className="mb-1 text-sm text-gray-500">
                      <span className="font-semibold">Click to upload</span> or
                      drag and drop
                    </p>
                    <p className="text-xs text-gray-400">
                      {form.image
                        ? `Selected: ${form.image.name}`
                        : "PNG, JPG, or GIF"}
                    </p>
                  </div>
                  <input
                    id="file-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg shadow-sm hover:shadow transition-colors duration-200"
            >
              Add Idea
            </button>
          </form>
        </div>

        {/* Separator line */}
        <div className="relative my-8">
          <div
            className="absolute inset-0 flex items-center"
            aria-hidden="true"
          >
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-3 bg-gray-50 text-gray-500 font-medium">
              Your Ideas ({ideas.length})
            </span>
          </div>
        </div>

        {/* Ideas Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {ideas.map((idea) => {
            const imageUrl = `http://localhost:5000/${idea.image}`;
            return (
              <div
                key={idea._id}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow duration-300"
              >
                {/* Image Container with Hover Effects & Action Button */}
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  <img
                    src={imageUrl}
                    alt={idea.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlay Button */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => setActiveImageUrl(imageUrl)}
                      className="bg-white text-gray-900 px-4 py-2 rounded-lg text-sm font-semibold shadow-sm hover:bg-gray-100 transition transform translate-y-2 group-hover:translate-y-0 duration-300"
                    >
                      View Full Image
                    </button>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 line-clamp-1 mb-2">
                      {idea.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-3 whitespace-pre-line">
                      {idea.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {ideas.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-300">
            <p className="text-gray-500">
              No ideas posted yet. Be the first to add one!
            </p>
          </div>
        )}
      </div>

      {/* Image Lightbox Modal */}
      {activeImageUrl && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setActiveImageUrl(null)}
        >
          <div className="relative max-w-3xl max-h-[85vh] overflow-hidden rounded-xl">
            <button
              className="absolute top-3 right-3 bg-black/60 text-white rounded-full p-2 hover:bg-black/80 transition"
              onClick={() => setActiveImageUrl(null)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <img
              src={activeImageUrl}
              alt="Preview"
              className="max-w-full max-h-[85vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
}
