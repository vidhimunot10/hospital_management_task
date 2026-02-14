import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
// import { UserPlus } from "lucide-react"; // I can use if valid, but let's stick to text or simple SVG if needed, or assume lucide is installed. I installed it.

const Register = () => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phoneNumber: "",
        email: "",
        role: "Patient",
        password: "",
    });
    const [error, setError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const { firstName, lastName, phoneNumber, email, role, password } = formData;

    const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await axios.post("/api/auth/register", formData);
            login(res.data.token, res.data.user);
            navigate("/dashboard");
        } catch (err: any) {
            setError(err.response?.data?.msg || "Registration failed");
        }
    };

    return (
        <div className="auth-container">
            <div className="glass-card">
                <h2 style={{ textAlign: "center", marginBottom: "1.5rem", color: "var(--primary)" }}>
                    Sign Up
                </h2>
                {error && <div style={{ color: "var(--error)", marginBottom: "1rem", textAlign: "center" }}>{error}</div>}
                <form onSubmit={onSubmit}>
                    <div className="form-group">
                        <label className="form-label">First Name</label>
                        <input
                            type="text"
                            name="firstName"
                            value={firstName}
                            onChange={onChange}
                            className="form-input"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Last Name</label>
                        <input
                            type="text"
                            name="lastName"
                            value={lastName}
                            onChange={onChange}
                            className="form-input"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input
                            type="text"
                            name="phoneNumber"
                            value={phoneNumber}
                            onChange={onChange}
                            className="form-input"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={onChange}
                            className="form-input"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Role</label>
                        <select
                            name="role"
                            value={role}
                            onChange={onChange}
                            className="form-input"
                        >
                            <option value="Patient">Patient</option>
                            <option value="Doctor">Doctor</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={password}
                            onChange={onChange}
                            className="form-input"
                            required
                            minLength={6}
                        />
                    </div>
                    <button type="submit" className="btn-primary">
                        Register
                    </button>
                </form>
                <div style={{ marginTop: "1rem", textAlign: "center" }}>
                    <p style={{ fontSize: "0.875rem" }}>
                        Already have an account? <Link to="/login" className="link">Login</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
