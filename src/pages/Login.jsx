import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import toast from 'react-hot-toast';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      toast.success('Login Successfully!');
      setTimeout(() => {
        navigate("/services");
      }, 1000)
    } catch {
      toast.error("Invalid email or password");
    }
  };

  return (
    <div className="auth-page">
      <div className="card">

        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>

          <p style={{ marginTop: "15px", textAlign: "center" }}>
            New User?{" "}
            <Link to="/register" style={{ color: "#4f46e5", fontWeight: 500 }}>
              Register
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}
