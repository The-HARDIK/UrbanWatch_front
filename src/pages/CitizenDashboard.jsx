import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import IssueMap from "../components/IssueMap";
import {
  createCitizenIssue,
  getCitizenData,
  markNotificationsRead,
  toggleIssueUpvote,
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

export default function CitizenDashboard() {
  const { user, logout } = useAuth();
  const [version, setVersion] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "ROAD",
    severity: 3,
    lat: "28.6139",
    lng: "77.2090",
    wardId: "",
  });

  const data = useMemo(() => getCitizenData(user._id), [user._id, version]);

  const refresh = () => setVersion((value) => value + 1);

  const submitIssue = () => {
    if (!form.title.trim() || !form.lat || !form.lng) {
      toast.error("Title and location are required.");
      return;
    }
    createCitizenIssue(user, form);
    toast.success("Issue added to the local demo.");
    setForm({
      title: "",
      description: "",
      category: "ROAD",
      severity: 3,
      lat: "28.6139",
      lng: "77.2090",
      wardId: "",
    });
    refresh();
  };

  const toggleNotifications = () => {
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
            maxWidth: "1280px",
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
              URBAN<span style={{ color: "#00ff88" }}>WATCH</span> CITIZEN
            </div>
            <div style={{ fontSize: "11px", color: "rgba(0,255,136,0.45)" }}>
              Welcome Back, {user?.email}
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <button
              onClick={toggleNotifications}
              style={{
                ...buttonStyle,
                background: "transparent",
                color: "#00ff88",
                border: "1px solid rgba(0,255,136,0.3)",
              }}
            >
              Notifications ({data.notifications.filter((n) => !n.isRead).length})
            </button>
            <button onClick={logout} style={buttonStyle}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "28px 24px 40px" }}>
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
            gridTemplateColumns: "1fr 1.15fr",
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
              Report New Issue
            </div>
            <div style={{ display: "grid", gap: "10px" }}>
              <input
                placeholder="Issue title"
                value={form.title}
                onChange={(event) =>
                  setForm((current) => ({ ...current, title: event.target.value }))
                }
                style={inputStyle}
              />
              <textarea
                placeholder="Describe the problem"
                value={form.description}
                onChange={(event) =>
                  setForm((current) => ({ ...current, description: event.target.value }))
                }
                style={{ ...inputStyle, minHeight: "110px", resize: "vertical" }}
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <select
                  value={form.category}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, category: event.target.value }))
                  }
                  style={inputStyle}
                >
                  {["ROAD", "WATER", "LIGHTING", "SANITATION", "OTHER"].map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <select
                  value={form.severity}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, severity: Number(event.target.value) }))
                  }
                  style={inputStyle}
                >
                  {[1, 2, 3, 4, 5].map((level) => (
                    <option key={level} value={level}>
                      Severity {level}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <input
                  placeholder="Latitude"
                  value={form.lat}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, lat: event.target.value }))
                  }
                  style={inputStyle}
                />
                <input
                  placeholder="Longitude"
                  value={form.lng}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, lng: event.target.value }))
                  }
                  style={inputStyle}
                />
              </div>
              <select
                value={form.wardId}
                onChange={(event) =>
                  setForm((current) => ({ ...current, wardId: event.target.value }))
                }
                style={inputStyle}
              >
                <option value="">Select ward</option>
                {data.wards.map((ward) => (
                  <option key={ward._id} value={ward._id}>
                    Ward {ward.number} - {ward.name}
                  </option>
                ))}
              </select>
              <button onClick={submitIssue} style={buttonStyle}>
                Submit Issue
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
              My Issue Map
            </div>
            <IssueMap issues={data.issues.filter((issue) => issue.location?.coordinates)} />
          </div>
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "14px",
            marginBottom: "20px",
          }}
        >
          {[
            { label: "My Reports", value: data.issues.length, color: "#e0ffe8" },
            {
              label: "Reported",
              value: data.issues.filter((issue) => issue.status === "REPORTED").length,
              color: "#ffaa00",
            },
            {
              label: "In Progress",
              value: data.issues.filter((issue) => issue.status === "IN_PROGRESS").length,
              color: "#00b7ff",
            },
            {
              label: "Resolved",
              value: data.issues.filter((issue) => issue.status === "RESOLVED").length,
              color: "#00ff88",
            },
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

        <section style={cardStyle}>
          <div
            style={{
              fontSize: "11px",
              letterSpacing: "0.18em",
              color: "#00ff88",
              textTransform: "uppercase",
              marginBottom: "14px",
            }}
          >
            My Reports
          </div>
          <div style={{ display: "grid", gap: "12px" }}>
            {data.issues.length === 0 && (
              <div style={{ color: "rgba(224,255,232,0.6)" }}>
                No issues yet. Submit one from the form above.
              </div>
            )}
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
                      {issue.category} | Severity {issue.severity}
                    </div>
                  </div>
                  <div style={{ color: "#00ff88", whiteSpace: "nowrap", fontSize: "12px" }}>
                    {issue.status}
                  </div>
                </div>

                <div style={{ fontSize: "12px", color: "rgba(224,255,232,0.75)", marginBottom: "10px" }}>
                  {issue.description || "No description added."}
                </div>

                {issue.assignedEngineer && (
                  <div style={{ fontSize: "12px", color: "#00ff88", marginBottom: "8px" }}>
                    Assigned engineer: {issue.assignedEngineer.name}
                  </div>
                )}

                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "10px" }}>
                  <span style={{ fontSize: "12px", color: "rgba(0,255,136,0.55)" }}>
                    Upvotes: {issue.upvotes.length}
                  </span>
                  <span style={{ fontSize: "12px", color: "rgba(0,255,136,0.55)" }}>
                    Due: {new Date(issue.dueAt).toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={() => {
                    toggleIssueUpvote(issue._id, user._id);
                    refresh();
                  }}
                  style={{
                    ...buttonStyle,
                    background: "transparent",
                    color: "#00ff88",
                    border: "1px solid rgba(0,255,136,0.3)",
                    marginBottom: "12px",
                  }}
                >
                  {issue.upvotes.includes(user._id) ? "Remove Upvote" : "Upvote"}
                </button>

                <div style={{ display: "grid", gap: "8px" }}>
                  {(issue.updates || []).map((update) => (
                    <div
                      key={update._id}
                      style={{
                        borderTop: "1px solid rgba(0,255,136,0.08)",
                        paddingTop: "8px",
                        fontSize: "12px",
                      }}
                    >
                      <div>{update.message}</div>
                      <div style={{ color: "rgba(0,255,136,0.45)", marginTop: "4px" }}>
                        {update.postedByName} | {new Date(update.createdAt).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
