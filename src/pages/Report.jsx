import { useEffect, useState } from "react";
import axios from "axios";

export default function Reports() {
    const user = JSON.parse(localStorage.getItem("user"));
    const [data, setData] = useState(null);

    useEffect(() => {
        axios
            .get(`http://localhost:5000/api/reports/provider/${user._id}`)
            .then(res => setData(res.data));
    }, []);

    if (!data)
    return (
        <div className="page">
        <div className="card">
            <p style={{ textAlign: "center", color: "#555" }}>
            Loading reports...
            </p>
        </div>
        </div>
    );

    return (
        <div className="page">
            <div className="card">
                <h2>Reports</h2>

                <p>Total Appointments: <strong>{data.total}</strong></p>
                <p>Completed: <strong>{data.completed}</strong></p>
                <p>Cancelled: <strong>{data.cancelled}</strong></p>
                <p>Busiest Time: <strong>{data.busiestTime || "N/A"}</strong></p>
            </div>
        </div>
    );
}
