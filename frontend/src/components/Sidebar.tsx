import {
    Dna,
    Settings,
    Calendar,
    Activity,
    LogOut,
    LayoutDashboard
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const Sidebar = ({ activeTab, setActiveTab }: SidebarProps) => {
    const { logout, user } = useAuth();

    const menuItems = [
        { id: 'overview', label: 'Dashboard', icon: LayoutDashboard, roles: ['Patient', 'Doctor', 'Admin'] },
        { id: 'appointments', label: 'Appointments', icon: Calendar, roles: ['Patient', 'Doctor'] }, // Doctor might want this too
        { id: 'records', label: 'Medical Records', icon: Activity, roles: ['Patient'] },
        { id: 'settings', label: 'Settings', icon: Settings, roles: ['Patient', 'Doctor', 'Admin'] },
    ];

    const filteredItems = menuItems.filter(item => item.roles.includes(user?.role || ''));

    return (
        <aside className="sidebar">
            <div style={{ padding: "0 1rem", marginBottom: "3rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ padding: "0.5rem", background: "var(--primary-light)", borderRadius: "0.5rem", color: "white" }}>
                    <Dna size={24} />
                </div>
                <h1 style={{ fontSize: "1.25rem", fontWeight: "700", color: "var(--primary)" }}>MediCare</h1>
            </div>

            <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {filteredItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        style={{
                            display: "flex", alignItems: "center", gap: "0.75rem",
                            padding: "0.75rem 1rem", borderRadius: "0.5rem",
                            background: activeTab === item.id ? "var(--primary)" : "transparent",
                            color: activeTab === item.id ? "white" : "var(--text-muted)",
                            border: "none",
                            width: "100%",
                            textAlign: "left",
                            cursor: "pointer",
                            transition: "all 0.2s"
                        }}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </button>
                ))}

                <div style={{ marginTop: "auto" }}>
                    <button onClick={logout} style={{
                        display: "flex", alignItems: "center", gap: "0.75rem",
                        padding: "0.75rem 1rem", width: "100%", background: "none",
                        color: "var(--error)", border: "none", cursor: "pointer",
                        marginTop: "1rem"
                    }}>
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </nav>
        </aside>
    )
}

export default Sidebar;
