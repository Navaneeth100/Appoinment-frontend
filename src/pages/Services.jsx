import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast';

export default function Services() {
  const [services, setServices] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    duration: "",
    price: ""
  });

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const loadServices = () => {
    axios
      .get("http://localhost:5000/api/services")
      .then(res => setServices(res.data));
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitService = async (e) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(
        `http://localhost:5000/api/services/${editingId}`,
        form
      );
      toast.success("Service Edited Successfully")
    } else {
      await axios.post("http://localhost:5000/api/services", {
        ...form,
        provider: user._id
      });
      toast.success("Service Added Successfully")
    }

    setForm({ name: "", duration: "", price: "" });
    setEditingId(null);
    loadServices();
  };

  const editService = (service) => {
    setEditingId(service._id);
    setForm({
      name: service.name,
      duration: service.duration,
      price: service.price
    });
  };

  const deleteService = async (id) => {
    await axios.delete(`http://localhost:5000/api/services/${id}`);
    toast.success("Sevice Deleted Successfully")
    loadServices();
  };

  return (
    <div className="page">
      <h2>Our Services</h2>

      {/* PROVIDER ONLY */}

      {user?.role === "provider" && (
        <div className="card">
          <h3>{editingId ? "Edit Service" : "Add New Service"}</h3>

          <form onSubmit={submitService}>
            <input
              name="name"
              placeholder="Service name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              name="duration"
              type="number"
              placeholder="Duration (mins)"
              value={form.duration}
              onChange={handleChange}
              required
            />
            <input
              name="price"
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {editingId ? "Update Service" : "Add Service"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm({ name: "", duration: "", price: "" });
                }}
                style={{ background: "#e5e7eb", color: "#111", marginTop: "10px" }}
              >
                Cancel
              </button>
            )}
          </form>
        </div>
      )}

      {/* SERVICE LIST */}

      <div className="grid">
        {services.map(service => {
          const providerId =
            typeof service.provider === "object"
              ? service.provider._id
              : service.provider;

          const isOwner =
            user?.role === "provider" && providerId === user._id;

          return (
            <div className="card" key={service._id}>
              <h3>{service.name}</h3>
              <p>Duration: {service.duration} mins</p>
              <p>Price: ₹{service.price}</p>

              {isOwner && (
                <>
                  <button onClick={() => editService(service)}>Edit</button>
                  <button
                    onClick={() => deleteService(service._id)}
                  >
                    Delete
                  </button>
                </>
              )}

              {user?.role === "user" && (
                <button onClick={() => navigate(`/book/${service._id}`)}>
                  Book
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
