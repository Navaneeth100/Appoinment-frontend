import { useEffect, useState } from "react";
import axios from "axios";
import toast from 'react-hot-toast';

export default function MyAppointments() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [appointments, setAppointments] = useState([]);

  const loadAppointments = () => {
    axios
      .get(`http://localhost:5000/api/appointments/user/${user._id}`)
      .then(res => setAppointments(res.data));
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const cancelAppointment = async (id) => {
    await axios.delete(`http://localhost:5000/api/appointments/${id}`);
    toast.success("Cancelled Successfully");
    loadAppointments();
  };

  // format Date

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }

  // 12-hour AM/PM

  const to12Hour = (time) => {
    const [h, m] = time.split(":").map(Number);
    const hour12 = h % 12 || 12;
    const ampm = h >= 12 ? "PM" : "AM";
    return `${hour12}:${m.toString().padStart(2, "0")} ${ampm}`;
  };


  return (
    <div className="page">
      <h2>My Appointments</h2>

      {appointments.length > 0 ? (
      <div className="horizontal-grid">
      {appointments.map(app => (
        <div className="card" key={app._id}>
          <h3>{app.service.name}</h3>
          <p>{formatDate(app.date)} at {to12Hour(app.time)}</p>
          <p>Status: {app.status}</p>

          {app.status === "booked" && (
            <button onClick={() => cancelAppointment(app._id)} style={{ background: "#ef4444", marginTop: "10px" }}>
              Cancel Booking
            </button>
          )}
        </div>
      ))}
    </div>
      ) : (
        <p style={{ color: "#777", marginTop: "20px" }}>
          No bookings found
        </p>
      )}
    </div>
  );
}
