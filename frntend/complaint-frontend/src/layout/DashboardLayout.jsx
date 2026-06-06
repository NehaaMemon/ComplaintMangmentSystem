import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";
import '../index.css';

export default function Layout() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
  // Example Structure
<div className="flex h-screen w-full overflow-hidden">
  <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />

  <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-gray-50">
    <Header onToggle={toggleSidebar} />
    <main className="flex-1 overflow-y-auto p-6">
      {/* Aapka Page Content (Dashboard/Complaints) yahan ayega */}
      <Outlet />
    </main>
  </div>
</div>
  );
}
