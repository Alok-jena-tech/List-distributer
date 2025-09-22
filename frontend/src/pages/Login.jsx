import React, { useContext, useState } from "react";
import { toast } from "sonner";
import styles from "./login.module.css";
import { adminLogin } from "../services/adminServices";
import { useNavigate } from "react-router-dom";
import AuthoContext from "../contexts/AuthoContext";

const Login = () => {
  const navigate = useNavigate();
  const { setAdminData, setToken } = useContext(AuthoContext);

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const validateForm = () => {
    if (!formData.email.trim() || !formData.password.trim()) {
      toast.error("Both fields are required");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Invalid email format");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      setLoading(true);
      const response = await adminLogin(formData);
      if (response?.token) {
        // Store JWT token in localStorage
        localStorage.setItem("token", JSON.stringify(response.token));
        localStorage.setItem("adminData", JSON.stringify(response.user));
        setToken(response.token);
        setAdminData(response.user);
        toast.success("successfully login");
        navigate("/admin-dashboard");
      } else {
        toast.error(response.message);
      }
      setLoading(false);
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Admin Login</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div>
            <label className={styles.label}>Email</label>
            <input
              type="email"
              name="email"
              className={styles.input}
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className={styles.label}>Password</label>
            <input
              type="password"
              name="password"
              className={styles.input}
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" disabled={loading} className={styles.button}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
