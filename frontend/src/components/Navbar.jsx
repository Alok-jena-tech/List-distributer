import React, { useContext } from "react";
import { HiOutlineUser } from "react-icons/hi2";
import styles from "./Navbar.module.css";
import AuthoContext from "../contexts/AuthoContext";

const Navbar = () => {
  const { adminData } = useContext(AuthoContext);
  return (
    <nav className={styles.navbar}>
      <div className={styles.profile}>
        <div className={styles.iconbox}>
          <HiOutlineUser className={styles.icon} />
        </div>

        {adminData && (
          <div className={styles.adminDataInfo}>
            <span className={styles.name}>{adminData.name}</span>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
