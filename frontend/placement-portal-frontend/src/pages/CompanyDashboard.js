import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/company.css"; // ✅ NEW


function CompanyDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState({});
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  useEffect(() => {
    fetchCompanyJobs();
  }, []);

  const fetchCompanyJobs = async () => {
    try {
      const res = await API.get(`/jobs/company/${user.id}`);
      setJobs(res.data);
    } catch (error) {
      alert("Error fetching company jobs");
    }
  };

  const fetchApplicants = async (jobId) => {
    try {
      const res = await API.get(`/applications/job/${jobId}`);
      setApplicants((prev) => ({ ...prev, [jobId]: res.data }));
    } catch (error) {
      alert("Error fetching applicants");
    }
  };

  const updateApplication = async (appId, action) => {
    try {
      await API.put(`/applications/${appId}/${action}`);
      alert(`Application ${action.toUpperCase()}ED`);

      const jobId = Object.keys(applicants).find((key) =>
        applicants[key].some((a) => a.id === appId)
      );
      fetchApplicants(jobId);
    } catch (error) {
      alert("Error updating application");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="company-container">
      
      <div className="company-header">
        <h2>Welcome, {user.name} (Company)</h2>

        <div>
          <button
            onClick={() => navigate("/add-job")}
            style={{ marginRight: "10px" }}
          >
            Add New Job
          </button>

          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {jobs.length === 0 ? (
        <p>No jobs posted yet.</p>
      ) : (
        jobs.map((job) => (
          <div
            key={job.id}
            className="card job-card"
            style={{
              border: "1px solid black",
              borderRadius: "8px",
              margin: "10px 0",
              padding: "15px",
            }}
          >
            <h3>{job.title}</h3>
            <p>{job.description}</p>

            <button onClick={() => fetchApplicants(job.id)}>
              View Applicants
            </button>

            {applicants[job.id] &&
              applicants[job.id].map((app) => (
                <div key={app.id} className="applicant-box">
                  
                  <p>
                    <b>Student:</b> {app.user?.name} ({app.user?.email})
                  </p>

                  <p className={`status-${app.status}`}>
                    Status: {app.status}
                  </p>

                  {app.resumeUrl && (
                    <a
                      href={`http://localhost:8080/api/users/resume/${app.user.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button>View Resume</button>
                    </a>
                  )}

                  {app.status === "APPLIED" && (
                    <div>
                      <button
                        onClick={() => updateApplication(app.id, "accept")}
                        style={{ marginRight: "10px" }}
                      >
                        Accept
                      </button>

                      <button
                        onClick={() => updateApplication(app.id, "reject")}
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
          </div>
        ))
      )}
    </div>
  );
}

export default CompanyDashboard;