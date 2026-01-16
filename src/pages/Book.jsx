import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from 'react-hot-toast';

// Generate time slots between start & end using duration (minutes)

const generateSlots = (startTime, endTime, duration) => {
  const slots = [];

  const [sh, sm] = startTime.split(":").map(Number);
  const [eh, em] = endTime.split(":").map(Number);

  let start = sh * 60 + sm;
  const end = eh * 60 + em;

  while (start + duration <= end) {
    const h = String(Math.floor(start / 60)).padStart(2, "0");
    const m = String(start % 60).padStart(2, "0");
    slots.push(`${h}:${m}`);
    start += duration;
  }

  return slots;
};

export default function Book() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [service, setService] = useState(null);
  const [availability, setAvailability] = useState(null);

  const [date, setDate] = useState("");
  const [slots, setSlots] = useState([]);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [selectedTime, setSelectedTime] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/services").then(res => {
      const found = res.data.find(s => s._id === id);
      setService(found);

      if (found?.provider) {
        const providerId =
          typeof found.provider === "object"
            ? found.provider._id
            : found.provider;

        axios
          .get(`http://localhost:5000/api/availability/${providerId}`)
          .then(a => setAvailability(a.data));
      }
    });
  }, [id]);

  //  Generate available slots when date changes

  useEffect(() => {
    if (!date || !service || !availability) {
      setSlots([]);
      return;
    }

    // Normalize selected weekday

    const selectedDay = new Date(date)
      .toLocaleDateString("en-US", { weekday: "long" })
      .toLowerCase();

    const workingDays = (availability.workingDays || []).map(d =>
      d.toLowerCase()
    );

    // Provider not working that day

    if (!workingDays.includes(selectedDay)) {
      setSlots([]);
      return;
    }

    // Missing working hours

    if (!availability.startTime || !availability.endTime) {
      setSlots([]);
      return;
    }

    const providerId = typeof service.provider === "object" ? service.provider._id : service.provider;

    axios
      .get(
        `http://localhost:5000/api/appointments/provider/${providerId}/${date}`
      )
      .then(res => {
        setBookedSlots(res.data.map(a => a.time));
      });

    // Generate slots

    const generated = generateSlots(
      availability.startTime,
      availability.endTime,
      service.duration
    );

    // Remove past slots (only for today)

    const today = new Date().toISOString().split("T")[0];

    const filtered = generated.filter(time => {
      if (date !== today) return true;
      return new Date(`${date}T${time}`) > new Date();
    });

    setSlots(filtered);
    setSelectedTime("");
  }, [date, service, availability]);

  // Book appointment

  const handleBook = async () => {
    const providerId =
      typeof service.provider === "object"
        ? service.provider._id
        : service.provider;

    await axios.post("http://localhost:5000/api/appointments", {
      user: user._id,
      provider: providerId,
      service: service._id,
      date,
      time: selectedTime
    });

    toast.success("Booked Successfully")
    setTimeout(() => {
      navigate("/appointments");
    }, 1000)
  };

  // 12-hour AM/PM

  const to12Hour = (time) => {
    const [h, m] = time.split(":").map(Number);
    const hour12 = h % 12 || 12;
    const ampm = h >= 12 ? "PM" : "AM";
    return `${hour12}:${m.toString().padStart(2, "0")} ${ampm}`;
  };

  return (
    <div className="page">
      <div className="card" style={{ maxWidth: "900px" }}>
        <h2>Book Appointment</h2>

        {service && (
          <>
            <p>
              <strong>Service:</strong> {service.name}
            </p>
            <p>
              <strong>Duration:</strong> {service.duration} mins
            </p>
          </>
        )}

        <label style={{ marginTop: "10px", display: "block", fontWeight: 500 }}>Select Date</label>
        <input
          type="date"
          value={date}
          style={{ maxWidth: "250px" }}
          onChange={e => setDate(e.target.value)}
        />

        {date && (
          <>
            <p style={{ marginTop: "15px" }}>
              <strong>Available Time Slots</strong>
            </p>

            <div className="slot-grid">
              {slots.map(time => (
                <button
                  key={time}
                  type="button"
                  disabled={bookedSlots.includes(time)}
                  onClick={() => setSelectedTime(time)}
                  style={{
                    background:
                      selectedTime === time ? "#22c55e" : "#4f46e5",
                    opacity: bookedSlots.includes(time) ? 0.4 : 1
                  }}
                >
                  {to12Hour(time)}
                </button>
              ))}
            </div>

            {slots.length === 0 && (
              <p style={{ marginTop: "12px", color: "#dc2626", fontWeight: 500 }}>
                No slots available for this date
              </p>
            )}
          </>
        )}

        <button
          onClick={handleBook}
          disabled={!selectedTime}
          style={{ marginTop: "20px", width: "100%" }}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}
