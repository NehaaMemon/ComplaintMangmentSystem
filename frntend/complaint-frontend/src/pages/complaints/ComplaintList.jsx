import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { ScaleLoader } from "react-spinners";
import { Plus, Pencil, Trash2, ClipboardList, User, Tag, Info } from "lucide-react";

export default function ComplaintList() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleStatusChange = async (id, statusId) => {

  try {

    await api.post(
      `/complaints/${id}/status`,
      {
        status_id: statusId
      }
    );

    toast.success("Status Updated");

    fetchComplaints();

  } catch (error) {

    toast.error("Status Update Failed");
  }
};

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: "bg-amber-50 text-amber-700 border-amber-200",
      resolved: "bg-emerald-50 text-emerald-700 border-emerald-200",
      rejected: "bg-rose-50 text-rose-700 border-rose-200",
    };
    const style = statusMap[status.toLowerCase()] || "bg-gray-50 text-gray-700 border-gray-200";

    return (
      <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${style}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      setLoading(false); // Initially set to true, but keeping your logic
      setLoading(true);
      const res = await api.get("/complaints");
      console.log( res.data);
      setComplaints(res.data.data);
    } catch (err) {
      toast.error("Failed to load complaints");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this complaint?")) return;
    try {
      await api.delete(`/complaints/${id}`);
      toast.success("Complaint deleted successfully");
      fetchComplaints();
    } catch (err) {
      toast.error(err.response?.data?.error || "Delete failed");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] bg-white rounded-2xl shadow-sm border border-gray-100">
        <ScaleLoader color="#3b82f6" height={35} width={4} radius={2} margin={2} />
        <p className="mt-4 text-gray-500 font-medium">Loading complaints...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header Section */}
      <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-lg">
            <ClipboardList className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              {user?.role?.name === "admin" ? "All Complaints" : "My Complaints"}
            </h1>
            <p className="text-sm text-gray-500">Manage and track service requests</p>
          </div>
        </div>

        {user?.role?.name !== "admin" && (
          <Link
            to="/complaints/create"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all shadow-sm shadow-blue-200"
          >
            <Plus className="w-4 h-4" />
            Create Complaint
          </Link>
        )}
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50">
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
              {user?.role?.name === "admin" && (
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
              )}
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {complaints.length > 0 ? (
              complaints.map((item, index) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4 text-sm font-medium text-gray-400">
                    #{index + 1}
                  </td>
                  {user?.role?.name === "admin" && (
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                          <User className="w-4 h-4 text-gray-500" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">{item.user?.name}</span>
                      </div>
                    </td>
                  )}
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-sm text-gray-600">
                      <Tag className="w-3.5 h-3.5 text-gray-400" />
                      {item.category?.name}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-600 max-w-xs truncate" title={item.description}>
                      {item.description}
                    </p>
                  </td>
                  {/* <td className="px-6 py-4">
                    {getStatusBadge(item.status?.name || "Pending")}
                  </td> */}
                  <td className="px-6 py-4">

  {user?.role?.name === "admin" ? (

    <select
      value={item.status_id}
      onChange={(e) =>
        handleStatusChange(
          item.id,
          e.target.value
        )
      }
      className="border rounded-lg px-3 py-2 text-sm"
    >
      <option value="1">Pending</option>
      <option value="2">In Progress</option>
      <option value="3">Resolved</option>
      <option value="4">Rejected</option>
    </select>

  ) : (

    getStatusBadge(item.status?.name || "Pending")

  )}

</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 opacity-100 transition-opacity">
                      {user?.role?.name !== "admin" && item.status?.name?.toLowerCase() === "pending" && (
                        <>
                          <Link
                            to={`/complaints/edit/${item.id}`}
                            className="p-2 text-amber-600 bg-amber-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-2 text-rose-600 bg-rose-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      {/* View Button (Always visible as an example) */}
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                         <Info className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={user?.role?.name === "admin" ? 6 : 5} className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="p-4 bg-gray-50 rounded-full mb-4">
                      <ClipboardList className="w-8 h-8 text-gray-300" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900">No complaints found</h3>
                    <p className="text-gray-500 max-w-xs mx-auto">
                      It looks like there are no complaints in the system right now.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
