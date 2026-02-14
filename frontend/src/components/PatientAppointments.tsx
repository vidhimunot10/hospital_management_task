import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { Calendar, Clock } from "lucide-react";

interface Appointment {
    _id: string;
    doctor: { firstName: string; lastName: string; _id: string };
    date: string;
    status: string;
    symptoms: string;
}

const PatientAppointments = () => {
    const { token } = useAuth();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const res = await axios.get("/api/appointments", {
                    headers: { "x-auth-token": token }
                });
                setAppointments(res.data);
            } catch (err) {
                console.error("Failed to fetch appointments", err);
            } finally {
                setLoading(false);
            }
        };
        fetchAppointments();
    }, [token]);

    if (loading) return <div>Loading...</div>;

    return (
        <div className="card">
            <h3 style={{ fontSize: "1.25rem", marginBottom: "1.5rem", fontWeight: "600" }}>My Appointments</h3>
            {appointments.length === 0 ? (
                <p style={{ color: "var(--text-muted)" }}>No appointments found.</p>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {appointments.map((apt) => (
                        <div key={apt._id} style={{
                            padding: "1.5rem", border: "1px solid #e5e7eb", borderRadius: "0.75rem",
                            background: "var(--background)", display: "flex", justifyContent: "space-between",
                            alignItems: "center", flexWrap: "wrap", gap: "1rem"
                        }}>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                                    <span style={{ fontWeight: "600", fontSize: "1.1rem" }}>Dr. {apt.doctor.firstName} {apt.doctor.lastName}</span>
                                    <span className={`badge badge-${apt.status === 'Confirmed' ? 'patient' : apt.status === 'Pending' ? 'admin' : 'doctor'}`}
                                        style={{ fontSize: "0.75rem", padding: "0.2rem 0.6rem" }}>
                                        {apt.status}
                                    </span>
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem", color: "var(--text-muted)", fontSize: "0.9rem" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                        <Calendar size={16} />
                                        <span>{new Date(apt.date).toLocaleDateString()}</span>
                                        <Clock size={16} style={{ marginLeft: "0.5rem" }} />
                                        <span>{new Date(apt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                    </div>
                                    <div style={{ marginTop: "0.5rem" }}>
                                        <span style={{ fontWeight: "500" }}>Reason:</span> {apt.symptoms}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PatientAppointments;
