const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: String,   // Student / Teacher / Parent / Visitor
  purpose: String,
  date: String,
  time: String,
  status: {
    type: String,
    default: "Pending"   // Pending / Approved / Rejected
  }
});

module.exports = mongoose.model("Appointment", AppointmentSchema);
