const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const { classifyUrgency } = require("./mlmodel");

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://localhost:27017/complaints", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const Complaint = mongoose.model("Complaint", {
  name: String,
  email: String,
  department: String,
  complaintType: String,
  description: String,
  urgency: String,
});

app.post("/complaint", async (req, res) => {
  const { name, email, department, complaintType, description } = req.body;
  const urgency = classifyUrgency(description);
  const newComplaint = new Complaint({
    name,
    email,
    department,
    complaintType,
    description,
    urgency,
  });
  await newComplaint.save();
  res.send({ message: "Complaint submitted", urgency });
});

app.get("/complaints", async (req, res) => {
  const complaints = await Complaint.find();
  res.send(complaints);
});
app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});


    
