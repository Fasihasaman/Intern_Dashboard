import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export default function Signup() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/signup", form);
            // Save token and name (optional)
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("name", res.data.name);
            localStorage.setItem("isLoggedIn", "true");

            alert("Signup successful!");
            navigate("/dashboard");
        } catch (err) {
            alert(err.response?.data?.message || "Signup failed");
        }
    };

    return (
        <form onSubmit={handleSignup} className="max-w-md mx-auto p-4">
            <h2 className="text-xl font-bold mb-4">Signup</h2>

            <input
                type="text"
                placeholder="Name"
                className="input border border-gray-300 p-2 mb-2 w-full"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
            />
            <input
                type="email"
                placeholder="Email"
                className="input border border-gray-300 p-2 mb-2 w-full"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
            />
            <input
                type="password"
                placeholder="Password"
                className="input border border-gray-300 p-2 mb-4 w-full"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
            />
            <button type="submit" className="btn bg-blue-500 text-white px-4 py-2 rounded w-full">
                Signup
            </button>
        </form>
    );
}
