import { BrowserRouter, Link, Route, Routes } from "react-router";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Projects from "./pages/Projects";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminProtectRoute from "./pages/admin/AdminProtectRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLayout from "./layouts/AdminLayout";

function App() {
  return (
    <BrowserRouter>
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
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
