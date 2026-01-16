import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return null;

    const logout = () => {
        localStorage.clear();
        setTimeout(() => {
            navigate("/");
        }, 1000)
    };

    return (
        <nav style={styles.nav}>
            <h3 style={styles.logo}>Appointment System</h3>

            <div style={styles.links}>
                <Link to="/services">Services</Link>

                {/* USER LINKS */}

                {user.role === "user" && (
                    <>
                        <Link to="/appointments">My Appointments</Link>
                    </>
                )}

                {/* PROVIDER LINKS */}

                {user.role === "provider" && (
                    <>
                        <Link to="/availability">My Availability</Link>
                        <Link to="/reports">Reports</Link>
                    </>
                )}

                <button onClick={logout} style={styles.logout}>
                    Logout
                </button>
            </div>
        </nav>
    );
}

const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        background: "#4f46e5",
        color: "#fff"
    },
    logo: {
        margin: 0
    },
    links: {
        display: "flex",
        gap: "40px",
        alignItems: "center"
    },
    logout: {
        background: "#ef4444",
        color: "#fff",
        border: "none",
        padding: "6px 12px",
        borderRadius: "6px",
        cursor: "pointer"
    }
};
