import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import SignUpForm from "../components/auth/SignUpForm";
import Home from "../pages/Dashboard/Home";
import DashboardLayout from "../layout/DashboardLayout";
import CreateComplaint from "../pages/complaints/CreateComplaints";
import ComplaintList from "../pages/complaints/ComplaintList";
import ComplaintDetail from "../pages/complaints/ComplaintDetail";
import EditComplaint from "../pages/complaints/EditComplaint";
import CategoryList from "../pages/categories/CategoryList";
import CreateCategory from "../pages/categories/CreateCategory";
import EditCategory from "../pages/categories/EditCategory";


function AppRoutes() {
  return (
    <BrowserRouter>

      <Routes>

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUpForm  />} />
            <Route element={<DashboardLayout />}>

        <Route path="/" element={<Home/>} />
        <Route
  path="/complaints"
  element={<ComplaintList />}
/>

<Route
  path="/complaints/create"
  element={<CreateComplaint />}
/>

<Route
  path="/complaints/:id"
  element={<ComplaintDetail />}
/>

<Route
  path="/complaints/edit/:id"
  element={<EditComplaint />}
/>
<Route path="/categories" element={<CategoryList />} />
<Route path="/categories/create" element={<CreateCategory />} />
<Route path="/categories/edit/:id" element={<EditCategory />} />
        </Route>
      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;
