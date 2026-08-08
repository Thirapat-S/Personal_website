import { BrowserRouter, Link, Route, Routes } from "react-router";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Projects from "./pages/Projects";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />}/>
          <Route path="/privacy" element={<PrivacyPolicy />}/>
          <Route path="/projects" element={<Projects />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
