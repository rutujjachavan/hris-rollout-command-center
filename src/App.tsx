import { useState } from "react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

type CountryRollout = {
  country: string
  region: string
  phase: "Planning" | "UAT" | "Training" | "Go-Live" | "Hypercare" | "Completed"
  progress: number
  risk: "Low" | "Medium" | "High"
  blockers: number
  issues: number
  delayedTasks: number
  goLive: string
  owner: string
  payrollReadiness: number
  trainingCompletion: number
  integrationStatus: string
  nextMilestone: string
  lastUpdated: string
  notes: string
}

function App() {
  const [activeFilter, setActiveFilter] = useState("All")
  const [selectedCountry, setSelectedCountry] = useState<CountryRollout | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [regionFilter, setRegionFilter] = useState("All")
  const [riskFilter, setRiskFilter] = useState("All")

  const rolloutData: CountryRollout[] = [
    {
      country: "Germany",
      region: "EMEA",
      phase: "Hypercare",
      progress: 92,
      risk: "Low",
      blockers: 0,
      issues: 3,
      delayedTasks: 0,
      goLive: "May 15",
      owner: "HRIS Germany",
      payrollReadiness: 96,
      trainingCompletion: 94,
      integrationStatus: "Stable",
      nextMilestone: "Hypercare closure review",
      lastUpdated: "Today, 09:30",
      notes: "Post go-live adoption is stable. Minor reporting tickets remain open.",
    },
    {
      country: "India",
      region: "APAC",
      phase: "UAT",
      progress: 68,
      risk: "Medium",
      blockers: 1,
      issues: 7,
      delayedTasks: 2,
      goLive: "June 02",
      owner: "HR Operations India",
      payrollReadiness: 72,
      trainingCompletion: 61,
      integrationStatus: "Payroll validation pending",
      nextMilestone: "UAT defect retest",
      lastUpdated: "Today, 11:10",
      notes: "Payroll testing needs attention before cutover approval.",
    },
    {
      country: "Poland",
      region: "EMEA",
      phase: "Training",
      progress: 51,
      risk: "High",
      blockers: 3,
      issues: 9,
      delayedTasks: 4,
      goLive: "June 18",
      owner: "Regional HR Poland",
      payrollReadiness: 46,
      trainingCompletion: 52,
      integrationStatus: "At risk",
      nextMilestone: "Training completion review",
      lastUpdated: "Yesterday, 17:45",
      notes: "Multiple blockers require escalation before go-live readiness can be confirmed.",
    },
    {
      country: "Mexico",
      region: "LATAM",
      phase: "Hypercare",
      progress: 88,
      risk: "Low",
      blockers: 0,
      issues: 4,
      delayedTasks: 0,
      goLive: "May 28",
      owner: "HRIS LATAM",
      payrollReadiness: 90,
      trainingCompletion: 89,
      integrationStatus: "Stable",
      nextMilestone: "Hypercare daily standup",
      lastUpdated: "Today, 08:20",
      notes: "Deployment is stable with low operational risk.",
    },
    {
      country: "United States",
      region: "NA",
      phase: "Go-Live",
      progress: 81,
      risk: "Medium",
      blockers: 1,
      issues: 6,
      delayedTasks: 1,
      goLive: "May 30",
      owner: "Global HR Tech",
      payrollReadiness: 82,
      trainingCompletion: 78,
      integrationStatus: "Monitoring",
      nextMilestone: "Cutover checklist approval",
      lastUpdated: "Today, 10:05",
      notes: "Cutover is progressing, but issue volume is still above target.",
    },
    {
      country: "United Kingdom",
      region: "EMEA",
      phase: "Completed",
      progress: 100,
      risk: "Low",
      blockers: 0,
      issues: 1,
      delayedTasks: 0,
      goLive: "April 25",
      owner: "HR Shared Services UK",
      payrollReadiness: 100,
      trainingCompletion: 98,
      integrationStatus: "Completed",
      nextMilestone: "Benefits realization review",
      lastUpdated: "May 08, 14:00",
      notes: "Rollout completed successfully with minimal post-launch support.",
    },
    {
      country: "France",
      region: "EMEA",
      phase: "Training",
      progress: 58,
      risk: "Medium",
      blockers: 1,
      issues: 5,
      delayedTasks: 2,
      goLive: "June 12",
      owner: "HR France",
      payrollReadiness: 63,
      trainingCompletion: 59,
      integrationStatus: "In progress",
      nextMilestone: "Manager training wave 2",
      lastUpdated: "Today, 12:20",
      notes: "Training completion must improve before go-live sign-off.",
    },
    {
      country: "Spain",
      region: "EMEA",
      phase: "Planning",
      progress: 32,
      risk: "High",
      blockers: 2,
      issues: 4,
      delayedTasks: 3,
      goLive: "July 05",
      owner: "HR Spain",
      payrollReadiness: 38,
      trainingCompletion: 24,
      integrationStatus: "Design pending",
      nextMilestone: "Local requirements sign-off",
      lastUpdated: "Yesterday, 15:15",
      notes: "Planning is behind schedule due to delayed local process confirmation.",
    },
    {
      country: "China",
      region: "APAC",
      phase: "UAT",
      progress: 63,
      risk: "Medium",
      blockers: 1,
      issues: 8,
      delayedTasks: 2,
      goLive: "June 22",
      owner: "HRIS APAC",
      payrollReadiness: 66,
      trainingCompletion: 57,
      integrationStatus: "Monitoring",
      nextMilestone: "Security role validation",
      lastUpdated: "Today, 13:40",
      notes: "UAT is active. Access role defects need resolution.",
    },
    {
      country: "Brazil",
      region: "LATAM",
      phase: "Training",
      progress: 49,
      risk: "High",
      blockers: 2,
      issues: 7,
      delayedTasks: 3,
      goLive: "July 10",
      owner: "HR LATAM",
      payrollReadiness: 50,
      trainingCompletion: 44,
      integrationStatus: "At risk",
      nextMilestone: "Payroll integration workshop",
      lastUpdated: "Yesterday, 18:05",
      notes: "Training and payroll readiness are both below target.",
    },
    {
      country: "Netherlands",
      region: "EMEA",
      phase: "Completed",
      progress: 100,
      risk: "Low",
      blockers: 0,
      issues: 0,
      delayedTasks: 0,
      goLive: "April 18",
      owner: "HR Operations NL",
      payrollReadiness: 100,
      trainingCompletion: 100,
      integrationStatus: "Completed",
      nextMilestone: "Closed",
      lastUpdated: "May 07, 09:00",
      notes: "No open rollout actions. Country is fully stabilized.",
    },
    {
      country: "Singapore",
      region: "APAC",
      phase: "Go-Live",
      progress: 84,
      risk: "Low",
      blockers: 0,
      issues: 2,
      delayedTasks: 0,
      goLive: "May 31",
      owner: "HRIS Singapore",
      payrollReadiness: 86,
      trainingCompletion: 87,
      integrationStatus: "Ready",
      nextMilestone: "Go-live confirmation",
      lastUpdated: "Today, 09:50",
      notes: "Country is on track for go-live with no critical blockers.",
    },
  ]

  const totalCountries = rolloutData.length
  const totalIssues = rolloutData.reduce((sum, item) => sum + item.issues, 0)
  const totalDelayedTasks = rolloutData.reduce((sum, item) => sum + item.delayedTasks, 0)
  const totalBlockers = rolloutData.reduce((sum, item) => sum + item.blockers, 0)
  const averageProgress = Math.round(
    rolloutData.reduce((sum, item) => sum + item.progress, 0) / totalCountries
  )

  const filteredData = rolloutData
    .filter((item) => {
      if (activeFilter === "All") return true
      if (activeFilter === "High Risk") return item.risk === "High"
      if (activeFilter === "Delayed") return item.delayedTasks > 0
      if (activeFilter === "Issues") return item.issues > 0
      if (activeFilter === "Blockers") return item.blockers > 0
      return item.phase === activeFilter
    })
    .filter((item) => {
      const text = `${item.country} ${item.region} ${item.owner} ${item.phase} ${item.risk}`.toLowerCase()
      return text.includes(searchTerm.toLowerCase())
    })
    .filter((item) => regionFilter === "All" || item.region === regionFilter)
    .filter((item) => riskFilter === "All" || item.risk === riskFilter)

  const cards = [
    { title: "Countries in Scope", value: totalCountries, filter: "All", subtitle: "Active rollout markets" },
    { title: "Rollout Progress", value: `${averageProgress}%`, filter: "All", subtitle: "Average completion" },
    { title: "Open Issues", value: totalIssues, filter: "Issues", subtitle: "Hypercare + UAT items" },
    { title: "Delayed Tasks", value: totalDelayedTasks, filter: "Delayed", subtitle: "Past due rollout tasks" },
    { title: "Open Blockers", value: totalBlockers, filter: "Blockers", subtitle: "Critical dependencies" },
    { title: "High Risk Countries", value: rolloutData.filter((item) => item.risk === "High").length, filter: "High Risk", subtitle: "Needs leadership attention" },
  ]

  const riskChartData = [
    { name: "Low", value: rolloutData.filter((item) => item.risk === "Low").length },
    { name: "Medium", value: rolloutData.filter((item) => item.risk === "Medium").length },
    { name: "High", value: rolloutData.filter((item) => item.risk === "High").length },
  ]

  const regionChartData = ["EMEA", "APAC", "LATAM", "NA"].map((region) => ({
    region,
    issues: rolloutData
      .filter((item) => item.region === region)
      .reduce((sum, item) => sum + item.issues, 0),
  }))

  const clearFilters = () => {
    setActiveFilter("All")
    setSearchTerm("")
    setRegionFilter("All")
    setRiskFilter("All")
  }

  const getRiskStyle = (risk: string) => {
    if (risk === "Low") return { color: "#22c55e", background: "rgba(34,197,94,0.12)" }
    if (risk === "Medium") return { color: "#facc15", background: "rgba(250,204,21,0.12)" }
    return { color: "#ef4444", background: "rgba(239,68,68,0.12)" }
  }

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "#22c55e"
    if (progress >= 60) return "#facc15"
    return "#ef4444"
  }

  return (
    <div style={{ backgroundColor: "#0f172a", minHeight: "100vh", color: "#f8fafc", fontFamily: "Arial, sans-serif", padding: "32px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <header style={{ marginBottom: "30px", textAlign: "center" }}>
          <p style={{ color: "#60a5fa", fontWeight: 700, letterSpacing: "1px", marginBottom: "8px" }}>
            SAP SUCCESSFACTORS GLOBAL DEPLOYMENT
          </p>
          <h1 style={{ fontSize: "42px", margin: 0, fontWeight: 800, color: "#f8fafc" }}>
            HRIS Rollout Command Center
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "16px", marginTop: "10px" }}>
            Automated rollout readiness, risk monitoring, issue tracking, and country deployment visibility.
          </p>
        </header>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "18px", marginBottom: "24px" }}>
          {cards.map((card) => (
            <button
              key={card.title}
              onClick={() => setActiveFilter(card.filter)}
              style={{
                backgroundColor: activeFilter === card.filter ? "#1d4ed8" : "#1e293b",
                padding: "22px",
                borderRadius: "18px",
                border: activeFilter === card.filter ? "1px solid #60a5fa" : "1px solid #334155",
                textAlign: "left",
                cursor: "pointer",
                color: "#f8fafc",
                transition: "0.2s",
              }}
            >
              <p style={{ color: "#bfdbfe", margin: 0, fontSize: "14px" }}>{card.title}</p>
              <h2 style={{ fontSize: "36px", margin: "12px 0 6px" }}>{card.value}</h2>
              <p style={{ color: "#cbd5e1", margin: 0, fontSize: "13px" }}>{card.subtitle}</p>
            </button>
          ))}
        </section>

        <section style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "18px", marginBottom: "24px" }}>
          <div style={panelStyle}>
            <h3 style={{ marginTop: 0 }}>Rollout Progress by Country</h3>
            <div style={{ width: "100%", height: 260 }}>
              <ResponsiveContainer>
                <BarChart data={rolloutData}>
                  <XAxis dataKey="country" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="progress" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={panelStyle}>
            <h3 style={{ marginTop: 0 }}>Risk Distribution</h3>
            <div style={{ width: "100%", height: 260 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={riskChartData} dataKey="value" nameKey="name" outerRadius={85} label>
                    {riskChartData.map((_, index) => (
                      <Cell key={index} fill={["#22c55e", "#facc15", "#ef4444"][index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={panelStyle}>
            <h3 style={{ marginTop: 0 }}>Issues by Region</h3>
            <div style={{ width: "100%", height: 260 }}>
              <ResponsiveContainer>
                <BarChart data={regionChartData}>
                  <XAxis dataKey="region" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="issues" fill="#f97316" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section style={filterPanelStyle}>
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search country, region, owner, phase..."
            style={inputStyle}
          />

          <select value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)} style={selectStyle}>
            <option value="All">All Regions</option>
            <option value="EMEA">EMEA</option>
            <option value="APAC">APAC</option>
            <option value="LATAM">LATAM</option>
            <option value="NA">NA</option>
          </select>

          <select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)} style={selectStyle}>
            <option value="All">All Risks</option>
            <option value="Low">Low Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="High">High Risk</option>
          </select>

          <button onClick={clearFilters} style={clearButtonStyle}>
            Clear Filters
          </button>
        </section>

        <section style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "22px" }}>
          {["All", "Planning", "UAT", "Training", "Go-Live", "Hypercare", "Completed", "High Risk", "Delayed", "Issues", "Blockers"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              style={{
                backgroundColor: activeFilter === filter ? "#2563eb" : "#1e293b",
                color: "#f8fafc",
                border: "1px solid #334155",
                padding: "10px 15px",
                borderRadius: "999px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              {filter}
            </button>
          ))}
        </section>

        <section style={{ ...panelStyle, overflowX: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
            <div>
              <h2 style={{ margin: 0, fontSize: "24px" }}>Global Rollout Status</h2>
              <p style={{ color: "#94a3b8", marginTop: "6px" }}>
                Showing {filteredData.length} of {totalCountries} countries · Click any country row to open rollout details
              </p>
            </div>

            <button onClick={clearFilters} style={clearButtonStyle}>
              Reset View
            </button>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "1080px" }}>
            <thead>
              <tr style={{ color: "#94a3b8", textAlign: "left" }}>
                <th style={thStyle}>Country</th>
                <th style={thStyle}>Region</th>
                <th style={thStyle}>Phase</th>
                <th style={thStyle}>Progress</th>
                <th style={thStyle}>Risk</th>
                <th style={thStyle}>Issues</th>
                <th style={thStyle}>Blockers</th>
                <th style={thStyle}>Go-Live</th>
                <th style={thStyle}>Owner</th>
                <th style={thStyle}>Details</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((item) => {
                const riskStyle = getRiskStyle(item.risk)

                return (
                  <tr
                    key={item.country}
                    onClick={() => setSelectedCountry(item)}
                    style={{ cursor: "pointer", transition: "0.2s" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#1e3a5f"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent"
                    }}
                  >
                    <td style={{ ...tdStyle, fontWeight: 700, color: "#93c5fd" }}>{item.country}</td>
                    <td style={tdStyle}>{item.region}</td>
                    <td style={tdStyle}>{item.phase}</td>
                    <td style={tdStyle}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{ width: "120px", height: "9px", backgroundColor: "#334155", borderRadius: "999px", overflow: "hidden" }}>
                          <div style={{ width: `${item.progress}%`, height: "100%", backgroundColor: getProgressColor(item.progress) }} />
                        </div>
                        <span>{item.progress}%</span>
                      </div>
                    </td>
                    <td style={tdStyle}>
                      <span style={{ color: riskStyle.color, backgroundColor: riskStyle.background, padding: "6px 11px", borderRadius: "999px", fontSize: "13px", fontWeight: 700 }}>
                        {item.risk}
                      </span>
                    </td>
                    <td style={tdStyle}>{item.issues}</td>
                    <td style={{ ...tdStyle, color: item.blockers > 0 ? "#ef4444" : "#22c55e", fontWeight: 700 }}>
                      {item.blockers}
                    </td>
                    <td style={tdStyle}>{item.goLive}</td>
                    <td style={tdStyle}>{item.owner}</td>
                    <td style={{ ...tdStyle, color: "#60a5fa", fontWeight: 800, fontSize: "18px" }}>→</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>
      </div>

      {selectedCountry && (
        <div
          onClick={() => setSelectedCountry(null)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(2,6,23,0.72)",
            display: "flex",
            justifyContent: "flex-end",
            zIndex: 50,
          }}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "420px",
              height: "100vh",
              backgroundColor: "#111827",
              borderLeft: "1px solid #334155",
              padding: "26px",
              overflowY: "auto",
              boxShadow: "-20px 0 40px rgba(0,0,0,0.45)",
            }}
          >
            <button
              onClick={() => setSelectedCountry(null)}
              style={{
                background: "transparent",
                color: "#94a3b8",
                border: "none",
                fontSize: "26px",
                cursor: "pointer",
                float: "right",
              }}
            >
              ×
            </button>

            <p style={{ color: "#60a5fa", fontWeight: 700, letterSpacing: "1px" }}>
              COUNTRY ROLLOUT DETAIL
            </p>

            <h2 style={{ fontSize: "32px", marginBottom: "6px" }}>{selectedCountry.country}</h2>

            <p style={{ color: "#94a3b8", marginTop: 0 }}>
              {selectedCountry.region} · {selectedCountry.phase} · Owner: {selectedCountry.owner}
            </p>

            <div style={{ marginTop: "22px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <MiniCard label="Progress" value={`${selectedCountry.progress}%`} />
              <MiniCard label="Risk" value={selectedCountry.risk} />
              <MiniCard label="Issues" value={selectedCountry.issues} />
              <MiniCard label="Blockers" value={selectedCountry.blockers} />
            </div>

            <DetailProgress label="Payroll Readiness" value={selectedCountry.payrollReadiness} color={getProgressColor(selectedCountry.payrollReadiness)} />
            <DetailProgress label="Training Completion" value={selectedCountry.trainingCompletion} color={getProgressColor(selectedCountry.trainingCompletion)} />
            <DetailProgress label="Overall Rollout Progress" value={selectedCountry.progress} color={getProgressColor(selectedCountry.progress)} />

            <div style={drawerSection}>
              <h3 style={{ marginTop: 0 }}>Deployment Readiness</h3>
              <p><strong>Integration Status:</strong> {selectedCountry.integrationStatus}</p>
              <p><strong>Go-Live Date:</strong> {selectedCountry.goLive}</p>
              <p><strong>Next Milestone:</strong> {selectedCountry.nextMilestone}</p>
              <p><strong>Last Updated:</strong> {selectedCountry.lastUpdated}</p>
            </div>

            <div style={drawerSection}>
              <h3 style={{ marginTop: 0 }}>Executive Notes</h3>
              <p style={{ color: "#cbd5e1", lineHeight: 1.6 }}>{selectedCountry.notes}</p>
            </div>

            <div style={drawerSection}>
              <h3 style={{ marginTop: 0 }}>Recommended Action</h3>
              <p style={{ color: "#cbd5e1", lineHeight: 1.6 }}>
                {selectedCountry.risk === "High"
                  ? "Escalate blockers to PMO leadership and review cutover readiness before confirming go-live."
                  : selectedCountry.risk === "Medium"
                  ? "Continue daily monitoring and close open UAT or training gaps before the next milestone."
                  : "Proceed with planned rollout activities and continue standard hypercare monitoring."}
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

function MiniCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div style={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "14px", padding: "14px" }}>
      <p style={{ color: "#94a3b8", margin: 0, fontSize: "13px" }}>{label}</p>
      <h3 style={{ margin: "8px 0 0", fontSize: "24px" }}>{value}</h3>
    </div>
  )
}

function DetailProgress({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div style={{ marginTop: "22px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
        <span style={{ color: "#cbd5e1" }}>{label}</span>
        <span>{value}%</span>
      </div>
      <div style={{ height: "10px", backgroundColor: "#334155", borderRadius: "999px", overflow: "hidden" }}>
        <div style={{ width: `${value}%`, height: "100%", backgroundColor: color }} />
      </div>
    </div>
  )
}

const panelStyle = {
  backgroundColor: "#1e293b",
  padding: "22px",
  borderRadius: "18px",
  border: "1px solid #334155",
}

const filterPanelStyle = {
  backgroundColor: "#1e293b",
  padding: "18px",
  borderRadius: "18px",
  border: "1px solid #334155",
  display: "grid",
  gridTemplateColumns: "2fr 1fr 1fr auto",
  gap: "12px",
  marginBottom: "20px",
}

const inputStyle = {
  backgroundColor: "#0f172a",
  color: "#f8fafc",
  border: "1px solid #334155",
  borderRadius: "12px",
  padding: "12px 14px",
  fontSize: "14px",
}

const selectStyle = {
  backgroundColor: "#0f172a",
  color: "#f8fafc",
  border: "1px solid #334155",
  borderRadius: "12px",
  padding: "12px 14px",
  fontSize: "14px",
}

const clearButtonStyle = {
  backgroundColor: "#2563eb",
  color: "#f8fafc",
  border: "1px solid #60a5fa",
  borderRadius: "12px",
  padding: "12px 16px",
  cursor: "pointer",
  fontSize: "14px",
  fontWeight: 700,
}

const thStyle = {
  padding: "14px",
  borderBottom: "1px solid #334155",
}

const tdStyle = {
  padding: "15px 14px",
  borderBottom: "1px solid #334155",
  color: "#cbd5e1",
}

const drawerSection = {
  marginTop: "22px",
  backgroundColor: "#1e293b",
  border: "1px solid #334155",
  borderRadius: "14px",
  padding: "16px",
}

export default App