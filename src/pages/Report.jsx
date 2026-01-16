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

    if (!data) return <p>Loading...</p>;

    return (
        <div className="page">
            <div className="card">
                <h2>Reports</h2>

                <p>Total Appointments: {data.total}</p>
                <p>Completed: {data.completed}</p>
                <p>Cancelled: {data.cancelled}</p>
                <p>Busiest Time: {data.busiestTime}</p>
            </div>
        </div>
    );
}
