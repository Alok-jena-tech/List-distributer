import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import styles from "./sidebar.module.css";
import { FaUser, FaSignOutAlt } from "react-icons/fa";
import { FiUpload } from "react-icons/fi";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className={styles.sidebar}>
      <h2 className={styles.title}>Admin Dashboard</h2>

      <nav className={styles.nav}>
        <NavLink
          to="/admin-dashboard"
          className={({ isActive }) =>
            isActive ? styles.activeLink1 : styles.link
          }
        >
          <FaUser />
          <span>Agents</span>
        </NavLink>

        <NavLink
          to="/admin-dashboard/uploads"
          className={({ isActive }) =>
            isActive ? styles.activeLink : styles.link
          }
        >
          <FiUpload />
          <span>Uploads</span>
        </NavLink>
      </nav>

      <div className={styles.logout}>
        <button onClick={handleLogout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
