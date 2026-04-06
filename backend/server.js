const express = require("express");
const cors = require("cors");
require("dotenv").config();   // LOAD ENV FIRST

require("./db");              // CONNECT DATABASE ONCE

const User = require("./models/User.js");
const Appointment = require("./models/Appointment.js");

const app = express();
app.use(cors());
app.use(express.json());

// SIGNUP
app.post("/signup", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send("Signup successful");
});

// LOGIN
app.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);
  if (user) res.send("Login success");
  else res.status(401).send("Invalid credentials");
});

// BOOK APPOINTMENT
app.post("/appointment", async (req, res) => {
  console.log("Incoming appointment:", req.body); // 👈 ADD THIS

  const appointment = new Appointment(req.body);
  await appointment.save();

  res.send("Appointment booked");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/appointments", async (req, res) => {
  const data = await Appointment.find();
  res.json(data);
});

app.post("/approve/:id", async (req, res) => {
  await Appointment.findByIdAndUpdate(req.params.id, {status: "Approved"});
  res.send("Approved");
});

app.post("/reject/:id", async (req, res) => {
  await Appointment.findByIdAndUpdate(req.params.id, {status: "Rejected"});
  res.send("Rejected");
});
