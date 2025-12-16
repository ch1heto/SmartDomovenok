import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import Docs from "./pages/Docs";
import Control from "./pages/Control";
import Charts from "./pages/Charts";
import Model from "./pages/Model";
import Assistant from "./pages/Assistant";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/control" element={<Control />} />
        <Route path="/charts" element={<Charts />} />
        <Route path="/model" element={<Model />} />
        <Route path="/assistant" element={<Assistant />} />

        {/* на всякий случай */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
