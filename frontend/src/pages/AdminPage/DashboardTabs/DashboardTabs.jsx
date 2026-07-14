import "./DashboardTabs.css";
import { Users, House, Star } from "lucide-react";

function DashboardTabs({ activeTab, setActiveTab, counts }) {
    const tabs = [
        {
            id: "users",
            label: "Users",
            icon: Users,
        },
        {
            id: "listings",
            label: "Listings",
            icon: House,
        },
        {
            id: "reviews",
            label: "Reviews",
            icon: Star,
        },
    ];

    return (
        
        <nav className="dashboard-tabs">
            {tabs.map((tab) => {
                const Icon = tab.icon;

                return (
                    <button
                            key={tab.id}
                            className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            <Icon size={18} />

                            <span>{tab.label}</span>

                            <span className="tab-count">
                                {counts[tab.id]}
                            </span>
                        </button>
                );
            })}
        </nav>
       
    );
}

export default DashboardTabs;