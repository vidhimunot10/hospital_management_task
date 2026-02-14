import { User, Lock, Bell } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Settings = () => {
    const { user } = useAuth();
    return (
        <div style={{ padding: "0" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", fontWeight: "600" }}>Account Settings</h2>

            <div className="card" style={{ marginBottom: "1rem" }}>
                <h3 style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <User size={18} /> Profile Information
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                        <label style={{ display: "block", fontSize: "0.875rem", color: "var(--text-muted)", marginBottom: "0.25rem" }}>First Name</label>
                        <input className="form-input" value={user?.firstName} disabled />
                    </div>
                    <div>
                        <label style={{ display: "block", fontSize: "0.875rem", color: "var(--text-muted)", marginBottom: "0.25rem" }}>Last Name</label>
                        <input className="form-input" value={user?.lastName} disabled />
                    </div>
                </div>
            </div>

            <div className="card" style={{ marginBottom: "1rem" }}>
                <h3 style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Lock size={18} /> Security
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
                    <div>
                        <button className="btn-primary" style={{ width: "auto", fontSize: "0.875rem" }}>Change Password</button>
                    </div>
                </div>
            </div>

            <div className="card">
                <h3 style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Bell size={18} /> Notifications
                </h3>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <input type="checkbox" id="emailNotifs" checked readOnly style={{ accentColor: "var(--primary)" }} />
                    <label htmlFor="emailNotifs" style={{ fontSize: "0.875rem" }}>Email me about new appointments</label>
                </div>
            </div>
        </div>
    );
};

export default Settings;
