import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import axios from "axios";
import "./App.css";

function ComplaintForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [complaintType, setComplaintType] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/complaint", {
      name,
      email,
      department,
      complaintType,
      description,
    });
    alert("Complaint Submitted!");
    setName("");
    setEmail("");
    setDepartment("");
    setComplaintType("");
    setDescription("");
  };

  return (
    <div className="App">
      <h1>Complaint Submission</h1>
      <Link to="/complaints"><button>View All Complaints</button></Link>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} required />
        <input placeholder="Complaint Type" value={complaintType} onChange={(e) => setComplaintType(e.target.value)} required />
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <button type="submit">Submit Complaint</button>
      </form>
    </div>
  );
}

function ComplaintList() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    const response = await axios.get("http://localhost:5000/complaints");
    setComplaints(response.data);
  };

  return (
    <div className="App">
      <h1>All Complaints</h1>
      <Link to="/"><button>Submit New Complaint</button></Link>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Complaint Type</th>
            <th>Description</th>
            <th>Urgency</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((c, i) => (
            <tr key={i}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.department}</td>
              <td>{c.complaintType}</td>
              <td>{c.description}</td>
              <td>{c.urgency}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ComplaintForm />} />
        <Route path="/complaints" element={<ComplaintList />} />
      </Routes>
    </Router>
  );
}

export default App;

