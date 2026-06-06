import { useEffect, useState } from "react";
import api from "../../api/axios";
import React from "react"
import { NavLink } from "react-router-dom";
import {
  Users,
  Layers,
  Clock,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  Link
} from "lucide-react";
import echo from "../../echo";

export default function Home() {
  const [dashboard, setDashboard] = useState(null);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => { fetchDashboard(); }, []);
  useEffect(() => {
    console.log(echo);

    echo.connector.pusher.connection.bind('connected', () => {
        console.log('✅ Reverb Connected');
    });

    echo.connector.pusher.connection.bind('error', (err) => {
        console.log('❌ Reverb Error', err);
    });
}, []);
  useEffect(() => {

    echo.channel("admin.notifications")
        .listen("MessageSent", (e) => {

            console.log("Realtime Notification", e);

            setNotifications(prev => [
                {
                    id: Date.now(),
                    message: e.message,
                    is_read: false
                },
                ...prev
            ]);

        });

    return () => {
        echo.leave("admin.notifications");
    };

}, []);


  const fetchDashboard = async () => {
    try {
      const res = await api.get("/dashboard");
      setDashboard(res.data);
    } catch (err) { console.log(err); }
  };

  if (!dashboard) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
    </div>
  );

  const isAdmin = dashboard.total_users;

  const stats = [
    { title: "Total Complaints", value: dashboard.total_complaints, icon: <BarChart3 className="text-blue-600" />, bg: "bg-blue-50" },
    { title: "Pending", value: dashboard.pending_complaints, icon: <Clock className="text-amber-600" />, bg: "bg-amber-50" },
    { title: "In Progress", value: dashboard.in_progress_complaints, icon: <AlertCircle className="text-indigo-600" />, bg: "bg-indigo-50" },
    { title: "Resolved", value: dashboard.resolved_complaints, icon: <CheckCircle2 className="text-emerald-600" />, bg: "bg-emerald-50" },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome, {isAdmin ? "Administrator" : "User"}
        </h1>
        <p className="text-gray-500">Here is what's happening with your complaints today.</p>
      </div>

      {/* STATS GRID */}
     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
  {stats.map((stat, i) => (
    <div
      key={i}
      className="group p-6 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Icon Container - Centered with mx-auto */}
      <div className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center mb-4 mx-auto shadow-inner group-hover:scale-110 transition-transform duration-300`}>
        {/* Yahan icon ka size thoda bada kiya gaya hai */}
        {React.cloneElement(stat.icon, { size: 28 })}
      </div>

      {/* Text Content - Centered */}
      <div className="flex flex-col items-center">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
          {stat.title}
        </p>
        <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          {stat.value}
        </h3>

        {/* Optional: Choti decorative line center mein */}
        <div className={`h-1 w-8 rounded-full mt-3 opacity-0 group-hover:opacity-100 transition-opacity ${stat.bg.replace('bg-', 'bg-').split(' ')[0]}`}></div>
      </div>
    </div>
  ))}
</div>

      {isAdmin && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="flex items-center gap-4 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
            <div className="p-4 bg-purple-50 text-purple-600 rounded-xl"><Users /></div>
            <div>
              <p className="text-sm text-gray-500">Total Registered Users</p>
              <p className="text-2xl font-bold text-gray-900">{dashboard.total_users}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
            <div className="p-4 bg-cyan-50 text-cyan-600 rounded-xl"><Layers /></div>
            <div>
              <p className="text-sm text-gray-500">Active Categories</p>
              <p className="text-2xl font-bold text-gray-900">{dashboard.total_categories}</p>
            </div>
          </div>
        </div>
      )}

      {/* RECENT TABLE */}
      <div className="bg-white border border-gray-100 shadow-sm rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900">Recent Complaints</h2>
        <NavLink
  to="/complaints"
  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
>
  View All
</NavLink>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
                {isAdmin && <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">User</th>}
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Description</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {dashboard.latest_complaints.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-700">{item.category?.name}</td>
                  {isAdmin && <td className="px-6 py-4 text-gray-600 text-sm">{item.user?.name}</td>}
                  <td className="px-6 py-4 text-gray-500 text-sm max-w-xs truncate">{item.description}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold capitalize
                      ${item.status?.name === "pending" ? "bg-amber-100 text-amber-700" :
                        item.status?.name === "in_progress" ? "bg-blue-100 text-blue-700" :
                        "bg-emerald-100 text-emerald-700"}
                    `}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5
                        ${item.status?.name === "pending" ? "bg-amber-500" :
                          item.status?.name === "in_progress" ? "bg-blue-500" :
                          "bg-emerald-500"}`}>
                      </span>
                      {item.status?.name.replace('_', ' ')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
