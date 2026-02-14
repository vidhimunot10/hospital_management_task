import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { Calendar, User, Clock, CheckCircle, XCircle } from "lucide-react";

interface Appointment {
    _id: string;
    patient: { firstName: string; lastName: string; _id: string }; // Depending on populate
    date: string;
    status: string;
    symptoms: string;
}

const DoctorDashboard = () => {
    const { token } = useAuth();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAppointments();
    }, []);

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

    const updateStatus = async (id: string, status: string) => {
        try {
            await axios.put(`/api/appointments/${id}`, { status }, {
                headers: { "x-auth-token": token }
            });
            fetchAppointments();
        } catch (err) {
            console.error("Failed to update status", err);
        }
    }

    if (loading) return <div>Loading...</div>;

    return (
        <div style={{ padding: "0" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", fontWeight: "600" }}>Doctor Dashboard</h2>

            <div className="card">
                <h3 style={{ fontSize: "1.25rem", marginBottom: "1rem", fontWeight: "600" }}>Upcoming Appointments</h3>
                {appointments.length === 0 ? (
                    <p style={{ color: "var(--text-muted)" }}>No appointments scheduled.</p>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        {appointments.map((apt) => (
                            <div key={apt._id} style={{
                                padding: "1rem", border: "1px solid #e5e7eb", borderRadius: "0.5rem",
                                display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem"
                            }}>
                                <div>
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                                        <User size={16} color="var(--primary)" />
                                        <span style={{ fontWeight: "600" }}>{apt.patient.firstName} {apt.patient.lastName}</span>
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-muted)", fontSize: "0.875rem" }}>
                                        <Calendar size={14} />
                                        <span>{new Date(apt.date).toLocaleDateString()}</span>
                                        <Clock size={14} style={{ marginLeft: "0.5rem" }} />
                                        <span>{new Date(apt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                    </div>
                                    <p style={{ fontSize: "0.875rem", marginTop: "0.5rem" }}><span style={{ fontWeight: "500" }}>Symptoms:</span> {apt.symptoms}</p>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                                    <span style={{
                                        padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: "600",
                                        background: apt.status === 'Confirmed' ? '#d1fae5' : apt.status === 'Pending' ? '#fef3c7' : '#fee2e2',
                                        color: apt.status === 'Confirmed' ? '#065f46' : apt.status === 'Pending' ? '#92400e' : '#991b1b'
                                    }}>
                                        {apt.status}
                                    </span>
                                    {apt.status === 'Pending' && (
                                        <>
                                            <button onClick={() => updateStatus(apt._id, 'Confirmed')} title="Confirm" style={{ background: "none", color: "var(--success)" }}>
                                                <CheckCircle size={20} />
                                            </button>
                                            <button onClick={() => updateStatus(apt._id, 'Cancelled')} title="Cancel" style={{ background: "none", color: "var(--error)" }}>
                                                <XCircle size={20} />
                                            </button>
                                        </>
                                    )}
                                    {apt.status === 'Confirmed' && (
                                        <button onClick={() => updateStatus(apt._id, 'Completed')} className="btn-primary" style={{ padding: "0.25rem 0.75rem", fontSize: "0.75rem" }}>
                                            Mark Complete
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DoctorDashboard;
