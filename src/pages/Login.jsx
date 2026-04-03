import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { DEMO_CREDENTIALS, authenticateUser } from "../mock/localData";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);
  const [mounted, setMounted] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = authenticateUser(email, password);
      if (!res) throw new Error("Invalid credentials");
      login(res.user, res.token);
      toast.success("Login successful.");
      if (res.user.role === "ADMIN") navigate("/admin");
      else if (res.user.role === "ENGINEER") navigate("/dashboard");
      else navigate("/citizen");
    } catch {
      toast.error("Use one of the demo credentials shown below.");
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (account) => {
    setEmail(account.email);
    setPassword(account.password);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#050a0f",
        display: "flex",
        overflow: "hidden",
        fontFamily: "'DM Mono', monospace",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@700;800&display=swap');
        @keyframes gridPulse {
          0%, 100% { opacity: 0.03; }
          50% { opacity: 0.08; }
        }
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 20px rgba(0, 255, 136, 0.15); }
          50% { box-shadow: 0 0 40px rgba(0, 255, 136, 0.35); }
        }
        .uw-input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(0,255,136,0.2);
          color: #e0ffe8;
          padding: 12px 0;
          font-family: 'DM Mono', monospace;
          font-size: 14px;
          outline: none;
          transition: border-color 0.3s;
          letter-spacing: 0.05em;
        }
        .uw-input:focus {
          border-bottom-color: #00ff88;
        }
        .uw-input::placeholder {
          color: rgba(0,255,136,0.25);
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .uw-btn {
          position: relative;
          width: 100%;
          background: #00ff88;
          color: #050a0f;
          border: none;
          padding: 14px;
          font-family: 'Syne', sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          cursor: pointer;
          overflow: hidden;
          transition: all 0.3s;
          clip-path: polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%);
        }
        .uw-btn:hover:not(:disabled) {
          background: #00ffaa;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(0,255,136,0.4);
        }
        .uw-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .grid-line-h {
          position: absolute;
          left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(0,255,136,0.15), transparent);
          animation: gridPulse 4s ease-in-out infinite;
        }
        .grid-line-v {
          position: absolute;
          top: 0; bottom: 0;
          width: 1px;
          background: linear-gradient(180deg, transparent, rgba(0,255,136,0.15), transparent);
          animation: gridPulse 4s ease-in-out infinite;
        }
        .scanline {
          position: absolute;
          left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(0,255,136,0.08), transparent);
          animation: scanline 8s linear infinite;
          pointer-events: none;
        }
      `}</style>

      <div
        style={{
          flex: 1,
          display: "none",
          position: "relative",
          overflow: "hidden",
          borderRight: "1px solid rgba(0,255,136,0.06)",
        }}
        className="left-panel"
      >
        {[15, 30, 45, 60, 75].map((pct) => (
          <div
            key={pct}
            className="grid-line-h"
            style={{ top: `${pct}%`, animationDelay: `${pct * 0.1}s` }}
          />
        ))}
        {[20, 40, 60, 80].map((pct) => (
          <div
            key={pct}
            className="grid-line-v"
            style={{ left: `${pct}%`, animationDelay: `${pct * 0.05}s` }}
          />
        ))}
      </div>

      <div
        style={{
          width: "100%",
          maxWidth: "520px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px 48px",
          position: "relative",
          animation: mounted ? "slideUp 0.6s ease forwards" : "none",
        }}
      >
        <div className="scanline" />

        <div style={{ marginBottom: "56px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "8px",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                border: "1px solid #00ff88",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  background: "#00ff88",
                  animation: "glowPulse 2s ease infinite",
                }}
              />
            </div>
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "20px",
                fontWeight: 800,
                color: "#e0ffe8",
                letterSpacing: "0.05em",
              }}
            >
              URBAN<span style={{ color: "#00ff88" }}>WATCH</span>
            </span>
          </div>
          <div
            style={{
              color: "rgba(0,255,136,0.55)",
              fontSize: "12px",
              lineHeight: 1.7,
              maxWidth: "360px",
            }}
          > 
          </div>
        </div>

        <div style={{ marginBottom: "40px" }}>
          <div
            style={{
              color: "rgba(0,255,136,0.5)",
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}
          >
              Welcome Back  
          </div>
          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "42px",
              fontWeight: 800,
              color: "#e0ffe8",
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            Sign
            <br />
            <span style={{ color: "#00ff88" }}>In.</span>
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "32px" }}
        >
          <div style={{ position: "relative" }}>
            <div
              style={{
                color: "rgba(0,255,136,0.4)",
                fontSize: "10px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: "8px",
              }}
            >
              Email Address
            </div>
            <input
              type="email"
              placeholder="user@example.com"
              className="uw-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
              required
            />
            {focused === "email" && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  bottom: "12px",
                  width: "6px",
                  height: "12px",
                  background: "#00ff88",
                  animation: "blink 1s step-end infinite",
                }}
              />
            )}
          </div>

          <div style={{ position: "relative" }}>
            <div
              style={{
                color: "rgba(0,255,136,0.4)",
                fontSize: "10px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: "8px",
              }}
            >
              Password
            </div>
            <input
              type="password"
              placeholder="Enter demo password"
              className="uw-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocused("password")}
              onBlur={() => setFocused(null)}
              required
            />
            {focused === "password" && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  bottom: "12px",
                  width: "6px",
                  height: "12px",
                  background: "#00ff88",
                  animation: "blink 1s step-end infinite",
                }}
              />
            )}
          </div>

          <button type="submit" disabled={loading} className="uw-btn">
            {loading ? "Authenticating..." : "Access System"}
          </button>
        </form>

        <div
          style={{
            marginTop: "26px",
            display: "grid",
            gap: "10px",
          }}
        >
          {[
            { label: "Admin Demo", account: DEMO_CREDENTIALS.admin },
            { label: "Engineer Demo", account: DEMO_CREDENTIALS.engineer },
            { label: "Citizen Demo", account: DEMO_CREDENTIALS.citizen },
          ].map(({ label, account }) => (
            <button
              key={label}
              type="button"
              onClick={() => fillDemo(account)}
              style={{
                background: "rgba(0,255,136,0.03)",
                border: "1px solid rgba(0,255,136,0.12)",
                color: "#e0ffe8",
                padding: "14px",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  color: "#00ff88",
                  fontSize: "11px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  marginBottom: "6px",
                }}
              >
                {label}
              </div>
              <div style={{ fontSize: "12px", marginBottom: "4px" }}>{account.email}</div>
              <div style={{ fontSize: "12px", color: "rgba(0,255,136,0.58)" }}>
                {account.password}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
