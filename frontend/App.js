import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [complaintType, setComplaintType] = useState("");
  const [description, setDescription] = useState("");
  const [complaints, setComplaints] = useState([]);
  const [showTable, setShowTable] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:3000/complaint", {
      name,
      email,
      department,
      complaintType,
      description,
    });
    setName("");
    setEmail("");
    setDepartment("");
    setComplaintType("");
    setDescription("");
    fetchComplaints();
    setShowTable(true);
  };

  const fetchComplaints = async () => {
    const response = await axios.get("http://localhost:3000/complaints");
    setComplaints(response.data);
  };

  return (
    <div className="App">
      <h1>Complaint Management System</h1>
      {!showTable ? (
        <form onSubmit={handleSubmit}>
          <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} required />
          <input placeholder="Complaint Type" value={complaintType} onChange={(e) => setComplaintType(e.target.value)} required />
          <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
          <button type="submit">Submit Complaint</button>
        </form>
      ) : (
        <div>
          <button onClick={() => setShowTable(false)}>Go Back</button>
          <h2>All Complaints</h2>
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
      )}
    </div>
  );
}

export default App;
