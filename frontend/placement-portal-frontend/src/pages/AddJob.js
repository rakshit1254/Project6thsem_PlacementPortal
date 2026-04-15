import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function AddJob() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleAddJob = async () => {
    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await API.post("/jobs/add", {
        title: title,
        description: description,
        company: {
          id: user.id, // ✅ correct format
        },
      });

      console.log("SUCCESS:", res.data);
      alert("Job Added Successfully");

      navigate("/company-dashboard");

    } catch (error) {
      console.log("FULL ERROR:", error.response?.data);
      alert("Error adding job");
    }
  };

  return (
    <div>
      <h2>Add New Job</h2>

      <div style={{ marginBottom: "10px" }}>
        <Link to="/company-dashboard">
          <button>Back to Dashboard</button>
        </Link>
      </div>

      <input
        placeholder="Job Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <textarea
        placeholder="Job Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></textarea>
      <br /><br />

      <button onClick={handleAddJob}>Add Job</button>
    </div>
  );
}

export default AddJob;