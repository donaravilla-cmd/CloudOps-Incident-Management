
import { useEffect, useState } from "react";
import {
  getIncidents,
  createIncident,
  updateIncident,
  deleteIncident,
} from "./services/api";
import "./App.css";

const initialForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Open",
  assignedTo: "Unassigned",
};

function App() {
  const [incidents, setIncidents] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  // Fetch incidents safely
  const fetchIncidents = async () => {
    try {
      setError("");

      const response = await getIncidents();
      const data = response.data;

      if (Array.isArray(data)) {
        setIncidents(data);
      } else if (Array.isArray(data.incidents)) {
        setIncidents(data.incidents);
      } else if (Array.isArray(data.data)) {
        setIncidents(data.data);
      } else {
        console.error("Unexpected API response:", data);
        setIncidents([]);
        setError("Unexpected response from the incidents API.");
      }
    } catch (err) {
      console.error("Fetch incidents error:", err);
      setIncidents([]);
      setError(
        err.response?.data?.message ||
        "Unable to load incidents. Check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  // Create incident
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    try {
      setSubmitting(true);
      setError("");

      await createIncident(form);

      setForm(initialForm);
      setShowForm(false);
      await fetchIncidents();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not create incident."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Update incident status
  const handleStatus = async (id, status) => {
    try {
      setError("");
      await updateIncident(id, { status });
      await fetchIncidents();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not update incident status."
      );
    }
  };

  // Delete incident
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this incident?")) {
      return;
    }

    try {
      setError("");
      await deleteIncident(id);
      await fetchIncidents();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not delete incident."
      );
    }
  };

  // Search incidents
  const filteredIncidents = incidents.filter((incident) => {
    const searchableText = [
      incident.title,
      incident.description,
      incident.assignedTo,
      incident.priority,
      incident.status,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchableText.includes(search.toLowerCase());
  });

  // Dashboard statistics
  const openCount = incidents.filter(
    (i) => i.status === "Open"
  ).length;

  const progressCount = incidents.filter(
    (i) => i.status === "In Progress"
  ).length;

  const resolvedCount = incidents.filter(
    (i) => i.status === "Resolved"
  ).length;

  const criticalCount = incidents.filter(
    (i) => i.priority === "Critical"
  ).length;

  return (
    <div className="app-shell">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <h2>CloudOps</h2>
            <span>INCIDENT CENTER</span>
          </div>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <div className="nav-item active">▦ Overview</div>
        <div className="nav-item">⚠ Incidents</div>
        <div className="nav-item">▣ Infrastructure</div>

        <div className="sidebar-bottom">
          <span className="online-dot"></span>
          <div>
            <strong>System Status</strong>
            <span>Monitoring active</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace /</span> Overview
          </div>

          <div className="top-right">
            <span className="live-dot"></span>
            Live monitoring
          </div>
        </header>

        {/* Page Heading */}
        <section className="welcome">
          <div>
            <p className="eyebrow">OPERATIONS OVERVIEW</p>
            <h1>Incident Dashboard</h1>
            <p className="subtitle">
              Monitor, manage, and resolve infrastructure incidents.
            </p>
          </div>

          <button
            className="primary-btn"
            onClick={() => {
              setError("");
              setShowForm(true);
            }}
          >
            + Create Incident
          </button>
        </section>

        {/* Error Message */}
        {error && (
          <div className="error-banner">
            {error}
            <button onClick={() => setError("")}>×</button>
          </div>
        )}

        {/* Statistics */}
        <section className="stats-grid">
          <Stat
            label="Total Incidents"
            value={incidents.length}
            icon="▦"
          />

          <Stat label="Open" value={openCount} icon="⚠" />

          <Stat
            label="In Progress"
            value={progressCount}
            icon="◷"
          />

          <Stat
            label="Resolved"
            value={resolvedCount}
            icon="✓"
          />

          <Stat
            label="Critical"
            value={criticalCount}
            icon="!"
          />
        </section>

        {/* Incident Table */}
        <section className="panel">

          <div className="panel-heading">
            <div>
              <h2>Incident Management</h2>
              <p>Track and manage all reported incidents.</p>
            </div>

            <div className="search-box">
              <span>⌕</span>

              <input
                placeholder="Search incidents..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <p className="empty-state">Loading incidents...</p>
          ) : (
            <div className="table-wrap">

              <table>
                <thead>
                  <tr>
                    <th>INCIDENT</th>
                    <th>PRIORITY</th>
                    <th>STATUS</th>
                    <th>ASSIGNED TO</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredIncidents.map((incident) => (
                    <tr key={incident._id}>

                      <td>
                        <strong>{incident.title}</strong>
                        <small>{incident.description}</small>
                      </td>

                      <td>
                        <span
                          className={`priority ${(incident.priority || "medium").toLowerCase()}`}
                        >
                          {incident.priority || "Medium"}
                        </span>
                      </td>

                      <td>
                        <select
                          className="status-select"
                          value={incident.status || "Open"}
                          onChange={(e) =>
                            handleStatus(
                              incident._id,
                              e.target.value
                            )
                          }
                        >
                          <option>Open</option>
                          <option>In Progress</option>
                          <option>Resolved</option>
                        </select>
                      </td>

                      <td>
                        {incident.assignedTo || "Unassigned"}
                      </td>

                      <td>
                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleDelete(incident._id)
                          }
                        >
                          Delete
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredIncidents.length === 0 && (
                <p className="empty-state">
                  No incidents found. Create an incident to get started.
                </p>
              )}

            </div>
          )}
        </section>
      </main>

      {/* Create Incident Modal */}
      {showForm && (
        <div className="modal-backdrop">

          <form className="modal" onSubmit={handleSubmit}>

            <div className="modal-heading">
              <div>
                <h2>Create Incident</h2>
                <p>Enter the incident details below.</p>
              </div>

              <button
                type="button"
                className="close-btn"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>
            </div>

            <label>Incident Title</label>

            <input
              required
              minLength={3}
              maxLength={100}
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              placeholder="e.g. API service unavailable"
            />

            <label>Description</label>

            <textarea
              required
              maxLength={1000}
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
              placeholder="Describe the incident..."
            />

            <label>Priority</label>

            <select
              value={form.priority}
              onChange={(e) =>
                setForm({ ...form, priority: e.target.value })
              }
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Critical</option>
            </select>

            <label>Assigned To</label>

            <input
              value={form.assignedTo}
              onChange={(e) =>
                setForm({
                  ...form,
                  assignedTo: e.target.value,
                })
              }
              placeholder="Team or engineer name"
            />

            <div className="modal-actions">

              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-btn"
                disabled={submitting}
              >
                {submitting ? "Creating..." : "Create Incident"}
              </button>

            </div>

          </form>
        </div>
      )}

    </div>
  );
}

// Statistics Card
function Stat({ icon, label, value }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>

      <div>
        <p>{label}</p>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

export default App;
