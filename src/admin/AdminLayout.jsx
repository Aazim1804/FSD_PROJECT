import { Outlet, NavLink } from "react-router-dom";
import "../Styles/Admin.css";

export default function AdminLayout() {
  return (
    <div className="admin-container">

      {/* Sidebar */}
      <div className="admin-sidebar">
        <h2 className="admin-logo">RestoAdmin</h2>

        <nav>
          <NavLink to="/admin-dashboard">Dashboard</NavLink>
        </nav>
      </div>

      {/* Main Area */}
      <div className="admin-main">
        <div className="admin-topbar">
          <h1>Admin Dashboard</h1>
        </div>
        

        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}