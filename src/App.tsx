import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Share from "./pages/Share";
import Settings from "./pages/Settings";
import ConnectProvider from "./pages/ConnectProvider";
import Privacy from "./pages/Privacy";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/share" element={<Share />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/connect" element={<ConnectProvider />} />
        <Route path="/privacy" element={<Privacy />} />
      </Route>
    </Routes>
  );
}
