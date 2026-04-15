import { useEffect, useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import "../styles/dashboard.css";
import "../styles/dashboard-enhanced.css"; // ✅ NEW


function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState({});
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await API.get("/jobs/all");
      setJobs(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleFileChange = (jobId, file) => {
    setSelectedFiles((prev) => ({
      ...prev,
      [jobId]: file,
    }));
  };

  const applyJob = async (jobId) => {
    const file = selectedFiles[jobId];

    if (!file) {
      alert("Please select resume");
      return;
    }

    const formData = new FormData();
    formData.append("userId", user.id);
    formData.append("jobId", jobId);
    formData.append("file", file);

    try {
      await API.post("/applications/apply", formData);
      alert("Applied Successfully");
    } catch (error) {
      alert("Error applying");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="container dashboard-container">
      
      <div className="header dashboard-header">
        <h2>Welcome, {user.name}</h2>

        <div>
          <Link to="/applied-jobs">
            <button className="btn btn-secondary">My Applications</button>
          </Link>

          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <h2>Available Jobs</h2>

      {jobs.map((job) => (
        <div key={job.id} className="card job-card">
          <h3>{job.title}</h3>
          <p>{job.description}</p>
          <p><b>Company:</b> {job.companyName}</p>

          <input
            type="file"
            accept=".pdf"
            className="file-input"
            onChange={(e) => handleFileChange(job.id, e.target.files[0])}
          />

          <br />

          <button
            className="btn btn-primary"
            onClick={() => applyJob(job.id)}
          >
            Apply
          </button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;