import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Pencil, ArrowLeft, Save, X, RefreshCw } from 'lucide-react';
import api from '../../api/axios';
import { ScaleLoader } from 'react-spinners';
import toast from 'react-hot-toast';

export default function EditCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await api.get(`/categories/${id}`);
        setName(res.data.name);
      } catch (error) {
        toast.error("Could not load category details");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategory();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Name cannot be empty");

    try {
      setUpdating(true);
      await api.put(`/categories/${id}`, { name });
      toast.success("Category Updated Successfully");
      navigate("/categories");
    } catch (error) {
      toast.error("Failed to update category");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <ScaleLoader color="#10b981" height={35} width={4} />
        <p className="mt-4 text-gray-500 font-medium">Fetching details...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <div className="p-1.5 bg-emerald-100 rounded-lg">
              <Pencil className="w-5 h-5 text-emerald-600" />
            </div>
            Edit Category
          </h2>
          <p className="text-sm text-gray-500 font-medium">ID: #{id}</p>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
        <form onSubmit={handleUpdate} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
              Category Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-gray-800 shadow-sm focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none transition-all"
              placeholder="Enter category name"
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={updating}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all disabled:opacity-70"
            >
              {updating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {updating ? "Updating..." : "Update Changes"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/categories")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gray-50 px-8 py-3.5 text-sm font-bold text-gray-600 hover:bg-gray-100 transition-all"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
