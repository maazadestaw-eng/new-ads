import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "./admin.css";

export default function AdvertiserLayout() {
  return (
    <div className="dashboard-shell">
      <Sidebar role="advertiser" />
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
}
