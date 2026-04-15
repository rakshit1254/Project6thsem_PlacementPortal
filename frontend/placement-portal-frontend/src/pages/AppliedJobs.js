import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function AppliedJobs() {
  const [applications, setApplications] = useState(null);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await API.get(`/applications/student/${user.id}`);
      console.log("Applications:", res.data);
      setApplications(res.data);
    } catch (error) {
      console.log(error);
      alert("Error fetching applications");
    }
  };

  if (applications === null) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h2>My Applications</h2>
      <div style={{ marginBottom: "20px" }}>
        <Link to="/dashboard">
          <button>Back to Dashboard</button>
        </Link>
      </div>

      {applications.length === 0 ? (
        <p>You have not applied to any jobs yet.</p>
      ) : (
        applications.map((app) => (
          <div
            key={app.id}
            style={{
              border: "1px solid gray",
              margin: "10px",
              padding: "10px",
            }}
          >
            <h3>{app.job.title}</h3>
            <p>{app.job.description}</p>
            <p>
              <b>Company:</b> {app.job.companyName || "Not Provided"}
            </p>
            <p>
              <b>Status:</b>{" "}
              {app.status ? app.status.toUpperCase() : "APPLIED"}
            </p>

            {/* ✅ View Resume Button */}
            {app.resumeUrl && (
              <a
                href={`http://localhost:8080/${app.resumeUrl}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button>View Resume</button>
              </a>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default AppliedJobs;