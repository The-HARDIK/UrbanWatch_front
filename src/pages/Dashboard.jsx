import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import {
  addEngineerUpdate,
  getEngineerData,
  markNotificationsRead,
  updateEngineerIssueStatus,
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

const textareaStyle = {
  width: "100%",
  background: "#09130f",
  border: "1px solid rgba(0,255,136,0.2)",
  color: "#e0ffe8",
  padding: "10px 12px",
  fontFamily: "'DM Mono', monospace",
  minHeight: "90px",
  resize: "vertical",
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [version, setVersion] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [drafts, setDrafts] = useState({});

  const data = useMemo(() => getEngineerData(user._id), [user._id, version]);

  const refresh = () => setVersion((value) => value + 1);

  const toggleNotifications = () => {
    if (!showNotifications) {
      markNotificationsRead(user._id);
      refresh();
    }
    setShowNotifications((value) => !value);
  };

  const handleStatusUpdate = (issueId, status) => {
    updateEngineerIssueStatus(issueId, status);
    toast.success(`Marked as ${status}.`);
    refresh();
  };

  const submitUpdate = (issueId) => {
    const message = drafts[issueId]?.trim();
    if (!message) {
      toast.error("Write an update first.");
      return;
    }
    addEngineerUpdate(issueId, message, user.name || user.email);
    setDrafts((current) => ({ ...current, [issueId]: "" }));
    toast.success("Progress update posted.");
    refresh();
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
              URBAN<span style={{ color: "#00ff88" }}>WATCH</span> ENGINEER
            </div>
            <div style={{ fontSize: "11px", color: "rgba(0,255,136,0.45)" }}>
              Welcome Back, {user?.email}
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <button onClick={toggleNotifications} style={ghostButtonStyle}>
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
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "14px",
            marginBottom: "20px",
          }}
        >
          {[
            { label: "Assigned", value: data.issues.length, color: "#e0ffe8" },
            {
              label: "Verified",
              value: data.issues.filter((issue) => issue.status === "VERIFIED").length,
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
            Assigned Issues
          </div>

          <div style={{ display: "grid", gap: "14px" }}>
            {data.issues.length === 0 && (
              <div style={{ color: "rgba(224,255,232,0.6)" }}>
                No assigned issues right now.
              </div>
            )}

            {data.issues.map((issue) => (
              <div
                key={issue._id}
                style={{
                  border: "1px solid rgba(0,255,136,0.1)",
                  padding: "16px",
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

                <div style={{ fontSize: "12px", color: "rgba(224,255,232,0.75)", marginBottom: "10px" }}>
                  {issue.description}
                </div>

                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "12px" }}>
                  {issue.status === "VERIFIED" && (
                    <button
                      onClick={() => handleStatusUpdate(issue._id, "IN_PROGRESS")}
                      style={buttonStyle}
                    >
                      Start Work
                    </button>
                  )}
                  {issue.status !== "RESOLVED" && (
                    <button
                      onClick={() => handleStatusUpdate(issue._id, "RESOLVED")}
                      style={ghostButtonStyle}
                    >
                      Mark Resolved
                    </button>
                  )}
                  <span style={{ fontSize: "12px", color: "rgba(0,255,136,0.55)", alignSelf: "center" }}>
                    Due: {new Date(issue.dueAt).toLocaleString()}
                  </span>
                </div>

                <textarea
                  placeholder="Write a progress update"
                  value={drafts[issue._id] || ""}
                  onChange={(event) =>
                    setDrafts((current) => ({
                      ...current,
                      [issue._id]: event.target.value,
                    }))
                  }
                  style={{ ...textareaStyle, marginBottom: "10px" }}
                />
                <button onClick={() => submitUpdate(issue._id)} style={buttonStyle}>
                  Post Update
                </button>

                <div style={{ display: "grid", gap: "8px", marginTop: "14px" }}>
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
