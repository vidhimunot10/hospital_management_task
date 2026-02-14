import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { User as UserIcon } from "lucide-react";
import Sidebar from "../components/Sidebar";

// Dashboards
import DoctorDashboard from "../components/DoctorDashboard";
import AdminDashboard from "../components/AdminDashboard";
import PatientOverview from "../components/PatientOverview";
import PatientAppointments from "../components/PatientAppointments";
import MedicalRecords from "../components/MedicalRecords";
import Settings from "../components/Settings";

const Dashboard = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState("overview");

    const renderContent = () => {
        if (activeTab === "settings") {
            return <Settings />;
        }

        switch (user?.role) {
            case 'Doctor':
                if (activeTab === 'appointments') return <DoctorDashboard />; // Doctor uses same dashboard for now or we can split
                return <DoctorDashboard />;
            case 'Admin':
                return <AdminDashboard />;
            case 'Patient':
                switch (activeTab) {
                    case 'appointments':
                        return <PatientAppointments />;
                    case 'records':
                        return <MedicalRecords />;
                    default:
                        return <PatientOverview />;
                }
            default:
                return <div>Role not recognized</div>;
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
            <main className="main-content">
                <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                    <div>
                        <h2 style={{ fontSize: "1.875rem", fontWeight: "600", color: "var(--text-main)" }}>
                            {activeTab === 'overview' ? `Welcome, ${user?.firstName}` :
                                activeTab.charAt(0).toUpperCase() + activeTab.slice(1).replace(/([A-Z])/g, ' $1')}
                        </h2>
                        {activeTab === 'overview' && <p style={{ color: "var(--text-muted)" }}>Here's what's happening today.</p>}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <div style={{ textAlign: "right" }}>
                            <p style={{ fontWeight: "500" }}>{user?.firstName}</p>
                            <span className={`badge badge-${user?.role ? user.role.toLowerCase() : 'patient'}`}>{user?.role}</span>
                        </div>
                        <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#e5e7eb", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <UserIcon size={20} color="var(--text-muted)" />
                        </div>
                    </div>
                </header>

                {renderContent()}
            </main>
        </div>
    );
};

export default Dashboard;
