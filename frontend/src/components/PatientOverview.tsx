import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { Calendar, Activity } from "lucide-react";
import BookAppointmentModal from "./BookAppointmentModal";

const PatientOverview = () => {
    const { user, token } = useAuth();
    const [appointments, setAppointments] = useState<any[]>([]);
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

    useEffect(() => {
        fetchAppointments();
    }, []);

    if (!user) return null;

    const fetchAppointments = async () => {
        try {
            const res = await axios.get("/api/appointments", {
                headers: { "x-auth-token": token }
            });
            setAppointments(res.data);
        } catch (err) {
            console.error("Failed to fetch appointments", err);
        }
    };

    return (
        <div className="grid-cols-2">
            <div className="card">
                <h3 style={{ fontSize: "1.25rem", marginBottom: "1rem", fontWeight: "600" }}>Patient Information</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #f3f4f6", paddingBottom: "0.5rem" }}>
                        <span style={{ color: "var(--text-muted)" }}>ID</span>
                        <span style={{ fontWeight: "500" }}>#{user.id ? user.id.substring(0, 8) : 'NA'}...</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #f3f4f6", paddingBottom: "0.5rem" }}>
                        <span style={{ color: "var(--text-muted)" }}>Name</span>
                        <span style={{ fontWeight: "500" }}>{user.firstName} {user.lastName}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #f3f4f6", paddingBottom: "0.5rem" }}>
                        <span style={{ color: "var(--text-muted)" }}>Role</span>
                        <span style={{ fontWeight: "500" }}>{user.role}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ color: "var(--text-muted)" }}>Status</span>
                        <span style={{ color: "var(--success)", fontWeight: "500" }}>Active</span>
                    </div>
                </div>
            </div>

            <div className="card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Next Appointment</h3>
                    <Calendar size={20} color="var(--primary)" />
                </div>

                {appointments.length > 0 ? (
                    <div style={{ background: "var(--background)", padding: "1rem", borderRadius: "0.5rem", borderLeft: "4px solid var(--primary)" }}>
                        <p style={{ fontWeight: "600", fontSize: "1rem" }}>Dr. {appointments[0].doctor.firstName} {appointments[0].doctor.lastName}</p>
                        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>{appointments[0].symptoms}</p>
                        <div style={{ marginTop: "0.5rem", display: "flex", gap: "1rem", fontSize: "0.875rem", color: "var(--text-muted)" }}>
                            <span>{new Date(appointments[0].date).toLocaleString()}</span>
                        </div>
                        <div style={{ marginTop: "0.5rem" }}>
                            <span className={`badge badge-${appointments[0].status === 'Confirmed' ? 'patient' : 'admin'}`} style={{ background: appointments[0].status === 'Confirmed' ? '#d1fae5' : '#fee2e2', color: appointments[0].status === 'Confirmed' ? '#065f46' : '#991b1b' }}>
                                {appointments[0].status}
                            </span>
                        </div>
                    </div>
                ) : (
                    <p style={{ color: "var(--text-muted)" }}>No upcoming appointments.</p>
                )}

                <div style={{ marginTop: "1rem", textAlign: "center" }}>
                    <button onClick={() => setIsBookingModalOpen(true)} className="btn-primary" style={{ width: "auto", padding: "0.5rem 1rem", fontSize: "0.875rem" }}>Book New Appointment</button>
                </div>
            </div>

            <div className="card" style={{ gridColumn: "1 / -1" }}>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "1rem", fontWeight: "600" }}>Recent Activity / History</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {appointments.map((apt) => (
                        <div key={apt._id} style={{ display: "flex", gap: "1rem", alignItems: "flex-start", paddingBottom: "1rem", borderBottom: "1px solid #f3f4f6" }}>
                            <div style={{
                                width: "32px", height: "32px", borderRadius: "50%",
                                background: "var(--secondary)", display: "flex",
                                alignItems: "center", justifyContent: "center", flexShrink: 0
                            }}>
                                <Activity size={16} color="var(--primary)" />
                            </div>
                            <div>
                                <p style={{ fontSize: "0.95rem", fontWeight: "500" }}>Appointment with Dr. {apt.doctor.firstName}</p>
                                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Status: {apt.status}</p>
                                <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>{new Date(apt.date).toLocaleDateString()}</p>
                            </div>
                        </div>
                    ))}
                    {appointments.length === 0 && <p style={{ color: "var(--text-muted)" }}>No recent activity.</p>}
                </div>
            </div>

            <BookAppointmentModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                onBooked={fetchAppointments}
            />
        </div>
    );
};

export default PatientOverview;
