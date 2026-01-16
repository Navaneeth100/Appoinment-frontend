import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import toast from 'react-hot-toast';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/auth/register", form);
    toast.success('Registered Successfully!');
    setTimeout(() => {
      navigate("/");
    }, 1000)
  };

  return (
    <div className="auth-page">
      <div className="card">
        <h2>Register</h2>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" onChange={handleChange} required />
          <input name="email" placeholder="Email" onChange={handleChange} required />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <select name="role" onChange={handleChange}>
            <option value="user">User</option>
            <option value="provider">Provider</option>
          </select>

          <button type="submit">Create Account</button>

          <p style={{ marginTop: "15px", textAlign: "center" }}>
            Already have an account?{" "}
            <Link to="/" style={{ color: "#4f46e5", fontWeight: 500 }}>
              Login
            </Link>
          </p>

        </form>
      </div>
      </div>
      );
}
