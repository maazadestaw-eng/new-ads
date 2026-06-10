import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import "./admin.css";

export default function AdminLayout() {
  return (
    <div className="dashboard-shell">
      <Sidebar role="admin" />
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
}
