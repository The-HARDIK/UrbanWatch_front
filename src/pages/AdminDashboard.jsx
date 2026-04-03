import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import IssueMap from "../components/IssueMap";
import {
  addWard,
  assignIssueToEngineer,
  autoAssignIssue,
  getAdminData,
  markNotificationsRead,
  removeWard,
  resetMockData,
} from "../mock/localData";

const pageStyle = {
  minHeight: "100vh",
  background: "#050a0f",
  color: "#e0ffe8",
  fontFamily: "'DM Mono', monospace",
};

const cardStyle = {
  background: "rgba(0,255,136,0.03)",
  border: "1px solid rgba(0,255,136,0.12)",
  padding: "20px",
};

const inputStyle = {
  width: "100%",
  background: "#09130f",
  border: "1px solid rgba(0,255,136,0.2)",
  color: "#e0ffe8",
  padding: "10px 12px",
  fontFamily: "'DM Mono', monospace",
};

const buttonStyle = {
  background: "#00ff88",
  color: "#041008",
  border: "none",
  padding: "10px 14px",
  cursor: "pointer",
  fontFamily: "'Syne', sans-serif",
  fontWeight: 700,
};

const ghostButtonStyle = {
  ...buttonStyle,
  background: "transparent",
  color: "#00ff88",
  border: "1px solid rgba(0,255,136,0.3)",
};

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [version, setVersion] = useState(0);
  const [wardForm, setWardForm] = useState({ number: "", name: "", area: "" });
  const [showNotifications, setShowNotifications] = useState(false);

  const data = useMemo(() => getAdminData(), [version]);

  const refresh = () => setVersion((value) => value + 1);

  const handleAssign = (issueId, engineerId) => {
    if (!engineerId) return;
    assignIssueToEngineer(issueId, engineerId);
    toast.success("Engineer assigned.");
    refresh();
  };

  const handleAutoAssign = (issueId) => {
    autoAssignIssue(issueId);
    toast.success("Issue auto-assigned.");
    refresh();
  };

  const handleAddWard = () => {
    if (!wardForm.number || !wardForm.name) {
      toast.error("Ward number and name are required.");
      return;
    }
    addWard(wardForm);
    setWardForm({ number: "", name: "", area: "" });
    toast.success("Ward created.");
    refresh();
  };

  const handleDeleteWard = (wardId) => {
    const removed = removeWard(wardId);
    if (!removed) {
      toast.error("Cannot delete a ward that already has issues.");
      return;
    }
    toast.success("Ward removed.");
    refresh();
  };

  const openNotifications = () => {
    if (!showNotifications) {
      markNotificationsRead(user._id);
      refresh();
    }
    setShowNotifications((value) => !value);
  };

  return (
    <div style={pageStyle}>
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 5,
          background: "rgba(5,10,15,0.96)",
          borderBottom: "1px solid rgba(0,255,136,0.12)",
        }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "20px",
                fontWeight: 800,
              }}
            >
              URBAN<span style={{ color: "#00ff88" }}>WATCH</span> ADMIN
            </div>
            <div style={{ fontSize: "11px", color: "rgba(0,255,136,0.45)" }}>
               Welcome Back {user?.email}
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <button onClick={openNotifications} style={ghostButtonStyle}>
              Notifications ({data.notifications.filter((n) => !n.isRead).length})
            </button>
            <button
              onClick={() => {
                resetMockData();
                toast.success("Demo data reset.");
                refresh();
              }}
              style={ghostButtonStyle}
            >
              Reset Demo
            </button>
            <button onClick={logout} style={buttonStyle}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main style={{ maxWidth: "1320px", margin: "0 auto", padding: "28px 24px 40px" }}>
        {showNotifications && (
          <section style={{ ...cardStyle, marginBottom: "20px" }}>
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "#00ff88",
                textTransform: "uppercase",
                marginBottom: "12px",
              }}
            >
              Notifications
            </div>
            {data.notifications.length === 0 ? (
              <div style={{ color: "rgba(224,255,232,0.55)" }}>No notifications.</div>
            ) : (
              data.notifications.map((item) => (
                <div
                  key={item._id}
                  style={{
                    padding: "10px 0",
                    borderTop: "1px solid rgba(0,255,136,0.08)",
                    color: item.isRead ? "rgba(224,255,232,0.72)" : "#e0ffe8",
                  }}
                >
                  <div>{item.message}</div>
                  <div style={{ fontSize: "11px", color: "rgba(0,255,136,0.45)", marginTop: "4px" }}>
                    {new Date(item.createdAt).toLocaleString()}
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "14px",
            marginBottom: "22px",
          }}
        >
          {[
            { label: "Total Issues", value: data.stats.total, color: "#e0ffe8" },
            { label: "Reported", value: data.stats.reported, color: "#ffaa00" },
            { label: "In Progress", value: data.stats.inProgress, color: "#00b7ff" },
            { label: "Resolved", value: data.stats.resolved, color: "#00ff88" },
          ].map((item) => (
            <div key={item.label} style={cardStyle}>
              <div style={{ fontSize: "11px", color: "rgba(0,255,136,0.45)", marginBottom: "8px" }}>
                {item.label}
              </div>
              <div style={{ fontSize: "34px", fontFamily: "'Syne', sans-serif", fontWeight: 800, color: item.color }}>
                {item.value}
              </div>
            </div>
          ))}
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr",
            gap: "20px",
            marginBottom: "20px",
          }}
        >
          <div style={cardStyle}>
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "#00ff88",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              Issue Map
            </div>
            <IssueMap issues={data.issues.filter((issue) => issue.location?.coordinates)} />
          </div>

          <div style={cardStyle}>
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "#00ff88",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              Engineer Workload
            </div>
            <div style={{ display: "grid", gap: "10px" }}>
              {data.workload.map((engineer) => (
                <div
                  key={engineer._id}
                  style={{
                    padding: "12px",
                    border: "1px solid rgba(0,255,136,0.1)",
                    background: "rgba(0,255,136,0.02)",
                  }}
                >
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>
                    {engineer.name}
                  </div>
                  <div style={{ fontSize: "12px", color: "rgba(224,255,232,0.65)", margin: "4px 0 8px" }}>
                    {engineer.email}
                  </div>
                  <div style={{ color: "#00ff88", fontSize: "13px" }}>
                    Active issues: {engineer.activeCount}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: "20px",
            marginBottom: "20px",
          }}
        >
          <div style={cardStyle}>
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "#00ff88",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              Active Issues
            </div>
            <div style={{ display: "grid", gap: "12px" }}>
              {data.issues.map((issue) => (
                <div
                  key={issue._id}
                  style={{
                    border: "1px solid rgba(0,255,136,0.1)",
                    padding: "14px",
                    background: "rgba(0,255,136,0.02)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", marginBottom: "10px" }}>
                    <div>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: "6px" }}>
                        {issue.title}
                      </div>
                      <div style={{ fontSize: "12px", color: "rgba(224,255,232,0.68)" }}>
                        {issue.category} | Severity {issue.severity} | Priority {issue.priorityScore}
                      </div>
                    </div>
                    <div style={{ color: "#00ff88", whiteSpace: "nowrap", fontSize: "12px" }}>
                      {issue.status}
                    </div>
                  </div>

                  <div style={{ fontSize: "12px", color: "rgba(224,255,232,0.72)", marginBottom: "10px" }}>
                    {issue.description}
                  </div>
                  <div style={{ fontSize: "12px", color: "rgba(0,255,136,0.52)", marginBottom: "12px" }}>
                    Reporter: {issue.reportedByName} | Upvotes: {issue.upvotes.length}
                  </div>

                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
                    <select
                      defaultValue=""
                      onChange={(event) => handleAssign(issue._id, event.target.value)}
                      style={{ ...inputStyle, maxWidth: "240px" }}
                    >
                      <option value="" disabled>
                        Assign engineer
                      </option>
                      {data.engineers.map((engineer) => (
                        <option key={engineer._id} value={engineer._id}>
                          {engineer.name}
                        </option>
                      ))}
                    </select>
                    <button onClick={() => handleAutoAssign(issue._id)} style={ghostButtonStyle}>
                      Auto Assign
                    </button>
                    {issue.assignedEngineer && (
                      <span style={{ fontSize: "12px", color: "#00ff88" }}>
                        Assigned: {issue.assignedEngineer.name}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gap: "20px" }}>
            <div style={cardStyle}>
              <div
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.18em",
                  color: "#00ff88",
                  textTransform: "uppercase",
                  marginBottom: "14px",
                }}
              >
                Add Ward
              </div>
              <div style={{ display: "grid", gap: "10px" }}>
                <input
                  placeholder="Ward number"
                  value={wardForm.number}
                  onChange={(event) =>
                    setWardForm((current) => ({ ...current, number: event.target.value }))
                  }
                  style={inputStyle}
                />
                <input
                  placeholder="Ward name"
                  value={wardForm.name}
                  onChange={(event) =>
                    setWardForm((current) => ({ ...current, name: event.target.value }))
                  }
                  style={inputStyle}
                />
                <input
                  placeholder="Area or zone"
                  value={wardForm.area}
                  onChange={(event) =>
                    setWardForm((current) => ({ ...current, area: event.target.value }))
                  }
                  style={inputStyle}
                />
                <button onClick={handleAddWard} style={buttonStyle}>
                  Save Ward
                </button>
              </div>
            </div>

            <div style={cardStyle}>
              <div
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.18em",
                  color: "#00ff88",
                  textTransform: "uppercase",
                  marginBottom: "14px",
                }}
              >
                Wards
              </div>
              <div style={{ display: "grid", gap: "10px" }}>
                {data.wards.map((ward) => {
                  const issueCount = data.issues.filter((issue) => issue.wardId === ward._id).length;
                  return (
                    <div
                      key={ward._id}
                      style={{
                        padding: "12px",
                        border: "1px solid rgba(0,255,136,0.1)",
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "12px",
                        alignItems: "center",
                      }}
                    >
                      <div>
                        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>
                          Ward {ward.number} - {ward.name}
                        </div>
                        <div style={{ fontSize: "12px", color: "rgba(224,255,232,0.65)" }}>
                          {ward.area || "No area set"} | Issues: {issueCount}
                        </div>
                      </div>
                      <button onClick={() => handleDeleteWard(ward._id)} style={ghostButtonStyle}>
                        Delete
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={cardStyle}>
              <div
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.18em",
                  color: "#00ff88",
                  textTransform: "uppercase",
                  marginBottom: "14px",
                }}
              >
                Assignment History
              </div>
              <div style={{ display: "grid", gap: "10px" }}>
                {data.history.map((item) => (
                  <div
                    key={item._id}
                    style={{
                      padding: "10px 0",
                      borderTop: "1px solid rgba(0,255,136,0.08)",
                      fontSize: "12px",
                    }}
                  >
                    <div>{item.issueTitle}</div>
                    <div style={{ color: "rgba(224,255,232,0.65)", margin: "4px 0" }}>
                      {item.engineerEmail}
                    </div>
                    <div style={{ color: "rgba(0,255,136,0.45)" }}>
                      {new Date(item.createdAt).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
