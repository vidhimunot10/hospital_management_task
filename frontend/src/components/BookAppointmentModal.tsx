import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { X } from "lucide-react";

interface Doctor {
    _id: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    email: string;
}

const BookAppointmentModal = ({ isOpen, onClose, onBooked }: { isOpen: boolean, onClose: () => void, onBooked: () => void }) => {
    const { token } = useAuth();
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [selectedDoctor, setSelectedDoctor] = useState("");
    const [date, setDate] = useState("");
    const [symptoms, setSymptoms] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (isOpen) {
            fetchDoctors();
        }
    }, [isOpen]);

    const fetchDoctors = async () => {
        try {
            const res = await axios.get("/api/users/doctors", {
                headers: { "x-auth-token": token }
            });
            setDoctors(res.data);
        } catch (err) {
            console.error("Failed to fetch doctors", err);
            setError("Could not load doctors list");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            await axios.post("/api/appointments", {
                doctorId: selectedDoctor,
                date,
                symptoms
            }, {
                headers: { "x-auth-token": token }
            });
            onBooked();
            onClose();
        } catch (err: any) {
            setError(err.response?.data?.msg || "Failed to book appointment");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content" style={{ textAlign: "left" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                    <h2 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Book Appointment</h2>
                    <button onClick={onClose} style={{ background: "none", cursor: "pointer" }}>
                        <X size={24} color="var(--text-muted)" />
                    </button>
                </div>

                {error && <div style={{ color: "var(--error)", marginBottom: "1rem" }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Select Doctor</label>
                        <select
                            className="form-input"
                            value={selectedDoctor}
                            onChange={(e) => setSelectedDoctor(e.target.value)}
                            required
                        >
                            <option value="">-- Choose a Doctor --</option>
                            {doctors.map(doc => (
                                <option key={doc._id} value={doc._id}>Dr. {doc.firstName} {doc.lastName}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Date & Time</label>
                        <input
                            type="datetime-local"
                            className="form-input"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Symptoms / Reason</label>
                        <textarea
                            className="form-input"
                            rows={3}
                            value={symptoms}
                            onChange={(e) => setSymptoms(e.target.value)}
                            required
                            placeholder="Briefly describe your symptoms..."
                        />
                    </div>

                    <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem", marginTop: "1.5rem" }}>
                        <button type="button" onClick={onClose} style={{ padding: "0.5rem 1rem", background: "none", border: "1px solid #d1d5db", borderRadius: "0.5rem", cursor: "pointer" }}>Cancel</button>
                        <button type="submit" disabled={loading} className="btn-primary" style={{ width: "auto" }}>
                            {loading ? "Booking..." : "Confirm Booking"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookAppointmentModal;
