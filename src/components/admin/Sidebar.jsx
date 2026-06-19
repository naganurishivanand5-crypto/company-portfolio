import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="admin-sidebar bg-dark text-white p-3" style={{ height: "100vh", width: "250px" }}>
      
      <h4 className="mb-4">Admin Panel</h4>

      <ul className="list-unstyled">

        <li className="mb-2">
          <NavLink className="text-white text-decoration-none" to="/admin/dashboard">
            Dashboard
          </NavLink>
        </li>

        <li className="mb-2">
          <NavLink className="text-white text-decoration-none" to="/admin/projects">
            Projects
          </NavLink>
        </li>

        <li className="mb-2">
          <NavLink className="text-white text-decoration-none" to="/admin/services">
            Services
          </NavLink>
        </li>

        <li className="mb-2">
          <NavLink className="text-white text-decoration-none" to="/admin/leads">
            Leads
          </NavLink>
        </li>

        <li className="mb-2">
          <NavLink className="text-white text-decoration-none" to="/admin/team">
            Team
          </NavLink>
        </li>

        <li className="mb-2">
          <NavLink className="text-white text-decoration-none" to="/admin/company-profile">
            Company Profile
          </NavLink>
        </li>

        <li className="mb-2">
          <NavLink className="text-white text-decoration-none" to="/admin/users">
            Users & Roles
          </NavLink>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;