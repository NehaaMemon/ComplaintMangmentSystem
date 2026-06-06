import React, { useState, useEffect } from 'react';
// 1. Navigation ke liye useNavigate import karein
import { useNavigate } from 'react-router-dom';
import api from "../../api/axios";
import toast from "react-hot-toast";

export default function CreateComplaint() {
  const navigate = useNavigate(); // Navigation hook initialize kiya

  // Form States
  const [categories, setCategories] = useState([]); // Dummy fallback data jo dropdown me dikhega
  const [selectedCategory, setSelectedCategory] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState(null);

  // Loader State (Yeh button ko controls karega)
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
  fetchCategories();
}, []);

const fetchCategories = async () => {
  try {

    const res = await api.get("/categories");

    console.log("Categories:", res.data);

    setCategories(res.data);

  } catch (error) {

    console.log("Category Error:", error);

    toast.error("Failed to load categories");

  }
};

  // Form Submit Handler
  const handleSubmit = async (e) => {
  e.preventDefault();

  setIsLoading(true);

  try {

    const data = new FormData();

    data.append("category_id", selectedCategory);
    data.append("description", description);

    if (images) {
      for (let i = 0; i < images.length; i++) {
        data.append("images[]", images[i]);
      }
    }

    const res = await api.post("/complaints", data);

    console.log(res);

    toast.success("Complaint submitted successfully!");

        setTimeout(() => {
        navigate("/complaints");
        }, 1500);

    // CLEAR FORM
    setSelectedCategory("");
    setDescription("");
    setImages(null);

    // REDIRECT
    navigate("/complaints");

  } catch (error) {

    console.log(error);

    toast.error("Something went wrong!");

  } finally {

    setIsLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 flex justify-center items-start md:items-center">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-sm border border-gray-100 p-8">

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Create Complaint</h2>
          <p className="text-sm text-gray-500 mt-1">Please fill in the details below to log your issue.</p>
        </div>

        {/* Form element par onSubmit lazmi check karein */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Dropdown Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category
            </label>
          <select
  value={selectedCategory}
  onChange={(e) => setSelectedCategory(e.target.value)}
  required
  className="w-full px-4 py-3 rounded-xl border border-gray-200"
>
  <option value="">
    Select Category
  </option>

  {categories.map((cat) => (
    <option
      key={cat.id}
      value={cat.id}
    >
      {cat.name.charAt(0).toUpperCase() + cat.name.slice(1)}
    </option>
  ))}
</select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>
            <textarea
              rows="5"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your problem in detail..."
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none bg-gray-50/50 text-gray-700"
            />
          </div>

          {/* Images Upload */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Images / Attachments
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl bg-gray-50/30">
              <div className="space-y-1 text-center">
                <div className="flex text-sm text-gray-600 justify-center">
                  <label className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500">
                    <span>Choose Files</span>
                    <input
                      type="file"
                      multiple
                      className="sr-only"
                      onChange={(e) => setImages(e.target.files)}
                    />
                  </label>
                </div>
                {images && <p className="text-xs text-emerald-600 font-medium mt-1">{images.length} file(s) selected</p>}
              </div>
            </div>
          </div>

          {/* Submit Button with Loader logic */}
          <button
            type="submit"
            disabled={isLoading} // Loader chalte waqt button disable ho jayega taake multiple clicks na hon
            className={`w-full py-3.5 px-4 rounded-xl font-medium text-white shadow-sm transition-all flex items-center justify-center space-x-2 ${
              isLoading
                ? 'bg-blue-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.99]'
            }`}
          >
            {isLoading ? (
              <>
                {/* Loader Spinner SVG */}
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Submitting Complaint...</span>
              </>
            ) : (
              <span>Submit Complaint</span>
            )}
          </button>

        </form>
      </div>
    </div>
  );
}
