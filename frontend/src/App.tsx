
import { useEffect, useState } from "react";
import {
  checkBackendHealth,
  getDashboardData,
} from "./services/api";
import "./App.css";

interface DashboardData {
  total_students: number;
  active_students: number;
  inactive_students: number;
  departments: number;
}

function App() {
  const [backendStatus, setBackendStatus] = useState("Checking");
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const health = await checkBackendHealth();
        setBackendStatus(health.status);

        const data = await getDashboardData();
        setDashboard(data);
        setError("");
      } catch {
        setBackendStatus("Unavailable");
        setError("Unable to connect to the backend API.");
      }
    }

    loadDashboard();
  }, []);

  const stats = [
    {
      title: "Total Students",
      value: dashboard?.total_students ?? "—",
      icon: "♙",
      color: "blue",
      description: "Registered students",
    },
    {
      title: "Active Students",
      value: dashboard?.active_students ?? "—",
      icon: "✓",
      color: "green",
      description: "Currently active",
    },
    {
      title: "Inactive Students",
      value: dashboard?.inactive_students ?? "—",
      icon: "◷",
      color: "orange",
      description: "Currently inactive",
    },
    {
      title: "Departments",
      value: dashboard?.departments ?? "—",
      icon: "▦",
      color: "purple",
      description: "Academic departments",
    },
  ];

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>EduPortal</h2>
            <span>Management System</span>
          </div>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="navigation">
          <a className="nav-link active" href="#dashboard">
            <span>▦</span> Dashboard
          </a>
          <a className="nav-link" href="#students">
            <span>♙</span> Students
          </a>
          <a className="nav-link" href="#analytics">
            <span>▥</span> Analytics
          </a>
          <a className="nav-link" href="#departments">
            <span>▤</span> Departments
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-label">SYSTEM</div>
          <div className="nav-link">
            <span>⚙</span> Settings
          </div>
          <div className="admin-profile">
            <div className="avatar">AD</div>
            <div>
              <strong>Administrator</strong>
              <span>Admin Account</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Topbar */}
        <header className="topbar">
          <div>
            <span className="breadcrumb">Pages / Dashboard</span>
            <h1>Dashboard Overview</h1>
          </div>

          <div className="topbar-right">
            <div className="system-status">
              <span
                className={`status-dot ${
                  backendStatus === "healthy" ? "online" : "offline"
                }`}
              />
              API {backendStatus}
            </div>
            <div className="top-avatar">AD</div>
          </div>
        </header>

        <div className="dashboard-container">

          {/* Welcome */}
          <section className="welcome-section">
            <div>
              <h2>Welcome back, Administrator 👋</h2>
              <p>Here's what's happening with your institution today.</p>
            </div>
            <div className="date-label">
              Student Management Portal
            </div>
          </section>

          {/* Error */}
          {error && (
            <div className="error-message">
              {error} Please check whether FastAPI is running.
            </div>
          )}

          {/* Statistics */}
          <section className="stats-grid">
            {stats.map((item) => (
              <div className="stat-card" key={item.title}>
                <div className="stat-top">
                  <span className="stat-title">{item.title}</span>
                  <div className={`stat-icon ${item.color}`}>
                    {item.icon}
                  </div>
                </div>
                <h2>{item.value}</h2>
                <p>{item.description}</p>
              </div>
            ))}
          </section>

          {/* Analytics */}
          <section className="content-grid" id="analytics">

            <div className="panel enrollment-panel">
              <div className="panel-heading">
                <div>
                  <h3>Enrollment Overview</h3>
                  <p>Student registration analytics</p>
                </div>
                <span className="panel-tag">Overview</span>
              </div>

              <div className="empty-chart">
                <div className="chart-bars">
                  {[35, 55, 40, 75, 48, 85, 60, 95, 50, 70, 42, 80].map(
                    (height, index) => (
                      <div
                        className="chart-bar"
                        key={index}
                        style={{ height: `${height}%` }}
                      />
                    )
                  )}
                </div>
                <div className="chart-months">
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map(
                    (month) => <span key={month}>{month}</span>
                  )}
                </div>
              </div>

              <p className="chart-note">
                Sample visual only — real enrollment analytics will be
                connected to ClickHouse in a later phase.
              </p>
            </div>

            <div className="panel department-panel" id="departments">
              <div className="panel-heading">
                <div>
                  <h3>Department Statistics</h3>
                  <p>Student distribution</p>
                </div>
              </div>

              <div className="department-empty">
                <div className="department-circle">0</div>
                <strong>No department data yet</strong>
                <span>Statistics will appear when student records are added.</span>
              </div>
            </div>
          </section>

          {/* Recent Students */}
          <section className="panel students-panel" id="students">
            <div className="panel-heading">
              <div>
                <h3>Recent Students</h3>
                <p>Latest student registrations</p>
              </div>
              <button className="primary-button" disabled>
                + Add Student
              </button>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>STUDENT</th>
                    <th>STUDENT ID</th>
                    <th>DEPARTMENT</th>
                    <th>COURSE</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={5} className="empty-table">
                      <div className="empty-icon">♙</div>
                      <strong>No students found</strong>
                      <span>
                        Student records will appear here after registration.
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <footer className="footer">
            Student Management Portal · Development Environment
          </footer>

        </div>
      </main>
    </div>
  );
}

export default App;
