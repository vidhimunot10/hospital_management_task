import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { login } = useAuth();

    // Welcome message state
    const [welcomeMessage, setWelcomeMessage] = useState("");

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await axios.post("/api/auth/login", { email, password });
            setWelcomeMessage(`Welcome ${res.data.user.firstName}. Role: ${res.data.user.role}`);

            // Show welcome message (simulating modal popup logic inside component state for simplicity, or we can use a proper modal)
            setTimeout(() => {
                login(res.data.token, res.data.user);
                navigate("/dashboard");
            }, 2000); // Redirect after 2 seconds
        } catch (err: any) {
            setError("Invalid credentials. Please try again.");
            console.error(err);
        }
    };

    return (
        <div className="auth-container">
            <div className="glass-card">
                <h2 style={{ textAlign: "center", marginBottom: "1.5rem", color: "var(--primary)" }}>Sign In</h2>
                {error && <div style={{ color: "var(--error)", marginBottom: "1rem", textAlign: "center" }}>{error}</div>}
                {welcomeMessage && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <h2 style={{ color: "var(--success)" }}>Success!</h2>
                            <p style={{ marginTop: "1rem", fontSize: "1.125rem" }}>{welcomeMessage}</p>
                        </div>
                    </div>
                )}

                <form onSubmit={onSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="form-input"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="form-input"
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary">Login</button>
                    <div style={{ marginTop: "1rem", textAlign: "center" }}>
                        <p style={{ fontSize: "0.875rem" }}>
                            Don't have an account? <Link to="/register" className="link">Register</Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
