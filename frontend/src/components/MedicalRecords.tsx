import { Activity } from "lucide-react";

const MedicalRecords = () => {
    return (
        <div style={{ padding: "0" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", fontWeight: "600" }}>Medical Records</h2>
            <div className="card">
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", height: "300px" }}>
                    <Activity size={64} style={{ marginBottom: "1rem", color: "var(--text-muted)" }} />
                    <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>No records found</h3>
                    <p style={{ color: "var(--text-muted)" }}>You don't have any medical records uploaded yet.</p>
                </div>
            </div>
        </div>
    );
};

export default MedicalRecords;
