import { useState, useEffect } from "react";
import { Users, Calendar } from "lucide-react";

const AdminDashboard = () => {
    // Stats placeholder
    const [stats, setStats] = useState({
        patients: 0,
        doctors: 0,
        appointments: 0
    });

    useEffect(() => {
        // Fetch stats if API available or mock
        setStats({ patients: 120, doctors: 15, appointments: 450 });
    }, []);

    return (
        <div style={{ padding: "0" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", fontWeight: "600" }}>Admin Dashboard</h2>

            <div className="grid-cols-2" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "1.5rem", marginBottom: "2rem" }}>
                <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
                    <Users size={32} color="var(--primary)" />
                    <h3 style={{ fontSize: "2rem", fontWeight: "700", margin: "0.5rem 0" }}>{stats.patients}</h3>
                    <p style={{ color: "var(--text-muted)" }}>Total Patients</p>
                </div>
                <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
                    <Users size={32} color="var(--accent)" />
                    <h3 style={{ fontSize: "2rem", fontWeight: "700", margin: "0.5rem 0" }}>{stats.doctors}</h3>
                    <p style={{ color: "var(--text-muted)" }}>Total Doctors</p>
                </div>
                <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
                    <Calendar size={32} color="var(--success)" />
                    <h3 style={{ fontSize: "2rem", fontWeight: "700", margin: "0.5rem 0" }}>{stats.appointments}</h3>
                    <p style={{ color: "var(--text-muted)" }}>Total Appointments</p>
                </div>
            </div>

            <div className="card">
                <h3 style={{ fontSize: "1.25rem", marginBottom: "1rem", fontWeight: "600" }}>Recent Activity</h3>
                <p style={{ color: "var(--text-muted)" }}>System checks nominal. Database healthy.</p>
                <div style={{ marginTop: "1rem" }}>
                    {/* List of recent registrations could go here */}
                    <div style={{ padding: "0.75rem", borderBottom: "1px solid #f3f4f6" }}>
                        <p style={{ fontWeight: "500" }}>New Doctor Registration</p>
                        <p style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>Dr. Emily Clark joined the platform.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
