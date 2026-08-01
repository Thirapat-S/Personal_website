import { BrowserRouter, Link, Route, Routes } from "react-router";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Projects from "./pages/Projects";
import { lazy, Suspense } from "react";

const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminProtectRoute = lazy(() => import("./pages/admin/AdminProtectRoute"));
const AdminLayout = lazy(() => import("./layouts/AdminLayout"));
const AdminProjectManagement = lazy(() => import("./pages/admin/AdminProjectManagement"));
const AdminProjectsEdit = lazy(() => import("./pages/admin/AdminProjectsEdit"));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />}/>
            <Route path="/privacy" element={<PrivacyPolicy />}/>
            <Route path="/projects" element={<Projects />}/>
          </Route>

          <Route path="/admin/login" element={<AdminLogin />}/>

          <Route path="/admin" element={<AdminProtectRoute />}>
            <Route element={<AdminLayout />}>
              <Route index element={<AdminDashboard />}/>
              <Route path="/admin/projects" element={<AdminProjectManagement />} />
              <Route path="/admin/projects/:projectId" element={<AdminProjectsEdit />}/>
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
