import Appointment from "../models/appointmentModel.js";

// Create
export const createAppointment = async (req, res) => {
  try {
    const newApp = new Appointment(req.body);
    await newApp.save();
    res.json(newApp);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Read
export const getAppointments = async (req, res) => {
  try {
    const data = await Appointment.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update
export const updateAppointment = async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete
export const deleteAppointment = async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
