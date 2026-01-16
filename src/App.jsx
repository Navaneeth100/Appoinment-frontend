import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Services from "./pages/Services";
import Book from "./pages/Book";
import MyAppointments from "./pages/MyAppointments";
import Availability from "./pages/Availability";
import Navbar from "./pages/Navbar";
import Reports from "./pages/Report";
import { Toaster } from "react-hot-toast";


export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/services" element={<Services />} />
        <Route path="/book/:id" element={<Book />} />
        <Route path="/appointments" element={<MyAppointments />} />
        <Route path="/availability" element={<Availability />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
        }}
      />
    </BrowserRouter>
  );
}