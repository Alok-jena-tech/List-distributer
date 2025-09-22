import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import PrivateRoute from "./PrivateRoute";
import AuthoProvider from "./contexts/AuthoProvider";
import { Toaster } from "sonner";
import UploadFiles from "./pages/UploadFiles";
import Home from "./pages/Home";

const App = () => {
  return (
    <BrowserRouter>
      {/* Global Toaster for notifications */}
      <Toaster position="top-right" richColors />
      <AuthoProvider>
        <Routes>
          <Route path="/" element={<Login />} />

          {/* Protected routes */}
          <Route
            path="/admin-dashboard"
            element={
              <PrivateRoute>
                <AuthoProvider>
                  <AdminDashboard />
                </AuthoProvider>
              </PrivateRoute>
            }
          >
            <Route index element={<Home />} />
            <Route path="uploads" element={<UploadFiles />} />
          </Route>
        </Routes>
      </AuthoProvider>
    </BrowserRouter>
  );
};

export default App;
