import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  name: String,
  date: String,
  time: String,
  reason: String,
  status: { type: String, default: "Booked" }
});

const Appointment = mongoose.model("Appointment", appointmentSchema);
export default Appointment;
