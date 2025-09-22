// src/components/UploadFile.jsx
import React, { useState } from "react";
import styles from "./uploadFile.module.css";
import { FiUploadCloud } from "react-icons/fi";
import { fileUpload } from "../services/uploadServices";
import { toast } from "sonner";

const UploadFile = () => {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
console.log("uploaf dile",file)
  const allowedExtensions = ["csv", "xlsx", "xls"];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    console.log("selectedfiel", selectedFile);
    if (!selectedFile) return;

    const fileExtension = selectedFile.name.split(".").pop().toLowerCase();

    if (!allowedExtensions.includes(fileExtension)) {
      toast.error("❌ Invalid file type. Only CSV, XLSX, and XLS are allowed.");
      setFile(null);
      setFileName("");
      return;
    }

    setFile(selectedFile);
    setFileName(selectedFile.name);
  };

  const handleSubmit = async () => {
    if (!file) {
      toast.error("⚠️ Please select a file before submitting.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fileUpload(formData);
console.log("respon",response)
      if (response.status === 200) {
        toast.success("File uploaded succesfully");
        setFile(null);
        setFileName("");
      }
      else{
        toast.error(response.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to upload file. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <label htmlFor="fileUpload" className={styles.uploadBox}>
        <FiUploadCloud size={40} color="#4f46e5" />
        <p>Click or Drag & Drop to Upload</p>
        <span>Accepted: .csv, .xlsx, .xls</span>
      </label>
      <input
        id="fileUpload"
        type="file"
        accept=".csv,.xlsx,.xls"
        className={styles.hiddenInput}
        onChange={handleFileChange}
      />

      {fileName && <p className={styles.success}>✅ Selected: {fileName}</p>}

      <button
        className={styles.submitBtn}
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Uploading..." : "Submit"}
      </button>
    </div>
  );
};

export default UploadFile;
