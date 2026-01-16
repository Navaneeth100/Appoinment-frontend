import { useEffect, useState } from "react";
import axios from "axios";
import toast from 'react-hot-toast';

export default function Availability() {
    const user = JSON.parse(localStorage.getItem("user"));

    const [data, setData] = useState({
        workingDays: [],
        startTime: "",
        endTime: "",
        blockedDates: []
    });

    useEffect(() => {
        axios
            .get(`http://localhost:5000/api/availability/${user._id}`)
            .then(res => {
                if (res.data) {
                    setData({
                        workingDays: res.data.workingDays || [],
                        startTime: res.data.startTime || "",
                        endTime: res.data.endTime || "",
                        blockedDates: res.data.blockedDates || []
                    });
                }
            });
    }, []);

    const toggleDay = (day) => {
        setData(prev => ({
            ...prev,
            workingDays: prev.workingDays.includes(day)
                ? prev.workingDays.filter(d => d !== day)
                : [...prev.workingDays, day]
        }));
    };

    const save = async () => {
        await axios.post("http://localhost:5000/api/availability", {
            ...data,
            provider: user._id
        });
        toast.success("Availability saved");
    };

    return (
        <div className="page">
          <div className="card" style={{ width: "100%", maxWidth: "none" }}>

            <h2>My Availability</h2>

            <h4>Working Days</h4>

        <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "nowrap" }}>
            {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map(day => (
                <label key={day} style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", whiteSpace: "nowrap" }}>
                    <input
                        type="checkbox"
                        checked={data.workingDays.includes(day)}
                        onChange={() => toggleDay(day)}
                    />
                    {" "}{day}
                </label>
            ))}
            </div>

            <h4 style={{ marginTop: "15px" }}>Working Time</h4>

            <label>Start Time</label>
            <input
                type="time"
                value={data.startTime}
                style={{ marginBottom: "10px" }}
                onChange={e => setData({ ...data, startTime: e.target.value })}
            />

            <label>End Time</label>
            <input
                type="time"
                value={data.endTime}
                onChange={e => setData({ ...data, endTime: e.target.value })}
            />

            <div style={{ marginTop: "20px", fontSize: "14px", color: "#555" }}>
                <strong>Current Availability:</strong>
                <p>Days: <strong>{data.workingDays.join(", ") || "None"}</strong></p>
                <p>Time: <strong>{data.startTime || "--"} - {data.endTime || "--"}</strong></p>
            </div>

            <button onClick={save} style={{ marginTop: "15px" }}>
                Save Availability
            </button>
          </div>
        </div>
    );
}
