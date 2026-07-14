import "./AdminHeader.css";
import { ShieldCheck } from "lucide-react";

function AdminHeader() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <div className="admin-icon">
          <ShieldCheck size={30} />
        </div>

        <div>
          <h1>Admin Dashboard</h1>
          <p>
            Manage users, listings and reviews across StayConnect.
          </p>
        </div>
      </div>

      <div className="admin-header-right">
        <span>{today}</span>
      </div>
    </header>
  );
}

export default AdminHeader;