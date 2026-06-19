// Alaska Consultancy Intelligence - Dashboard & Notifications Module

let charts = {}; // Holds Chart.js instances to allow updating/destroying

// Calculate KPIs and Render Charts
function renderDashboard() {
  const parcels = window.alaskaParcels;

  // 1. Calculate KPI Metrics
  const totalParcelsCount = parcels.length;
  const totalAcreage = parcels.reduce((sum, p) => sum + p.acreage, 0);
  const acquiredCount = parcels.filter(p => p.status === "Acquired").length;
  const rejectedCount = parcels.filter(p => p.status === "Rejected").length;
  
  // Pending = Total - Acquired - Rejected
  const pendingCount = totalParcelsCount - acquiredCount - rejectedCount;

  // Update KPI Cards in DOM
  document.getElementById('kpi-total-parcels').innerText = totalParcelsCount.toLocaleString();
  document.getElementById('kpi-total-acreage').innerText = `${totalAcreage.toLocaleString()} ac`;
  document.getElementById('kpi-acquired-parcels').innerText = acquiredCount.toLocaleString();
  document.getElementById('kpi-pending-parcels').innerText = pendingCount.toLocaleString();
  document.getElementById('kpi-rejected-parcels').innerText = rejectedCount.toLocaleString();

  // 2. Prepare Data for Acquisition Progress (Parcels by Stage)
  const progressData = {
    "Available": 0,
    "Due Diligence": 0,
    "Negotiation": 0,
    "Under Contract": 0,
    "Acquired": 0,
    "Rejected": 0
  };
  parcels.forEach(p => {
    if (progressData[p.status] !== undefined) {
      progressData[p.status]++;
    }
  });

  // 3. Prepare Data for Area Distribution by Sector
  const areaData = {};
  parcels.forEach(p => {
    areaData[p.region] = (areaData[p.region] || 0) + p.acreage;
  });

  // 4. Prepare Data for Village-wise Land Count
  const villageData = {};
  parcels.forEach(p => {
    villageData[p.region] = (villageData[p.region] || 0) + 1;
  });

  // 5. Render Chart.js instances
  renderProgressChart(progressData);
  renderAreaChart(areaData);
  renderVillageChart(villageData);

  // 6. Render Feeds
  renderNotificationsList();
  renderActivityList();
}

// Chart 1: Acquisition Progress (Horizontal Bar Chart)
function renderProgressChart(data) {
  const ctx = document.getElementById('progressChart').getContext('2d');
  if (charts.progress) charts.progress.destroy();

  const labels = Object.keys(data);
  const values = Object.values(data);
  const colors = labels.map(label => window.getStatusColor(label));

  charts.progress = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        data: values,
        backgroundColor: colors,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 4
      }]
    },
    options: {
      indexAxis: 'y', // Horizontal bars
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { color: 'rgba(16, 185, 129, 0.05)' },
          ticks: { color: '#94a3b8', font: { family: 'ui-monospace', size: 10 } }
        },
        y: {
          grid: { display: false },
          ticks: { color: '#f8fafc', font: { family: 'Inter', size: 11, weight: '500' } }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(context) {
              return ` Plots: ${context.raw}`;
            }
          }
        }
      }
    }
  });
}

// Chart 2: Area Distribution by Sector (Donut Chart)
function renderAreaChart(data) {
  const ctx = document.getElementById('areaChart').getContext('2d');
  if (charts.area) charts.area.destroy();

  const labels = Object.keys(data);
  const values = Object.values(data);

  charts.area = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: values,
        backgroundColor: [
          '#10b981', // Emerald
          '#38bdf8', // Sky Blue
          '#fbbf24', // Gold
          '#a855f7', // Purple
          '#f43f5e', // Rose
          '#64748b'  // Slate
        ],
        borderWidth: 1,
        borderColor: 'rgba(2, 6, 8, 0.8)'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: '#94a3b8',
            font: { family: 'Inter', size: 11 }
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return ` Area: ${context.raw.toLocaleString()} acres`;
            }
          }
        }
      }
    }
  });
}

// Chart 3: Village-Wise Land Count (Vertical Bar Chart)
function renderVillageChart(data) {
  const ctx = document.getElementById('villageChart').getContext('2d');
  if (charts.village) charts.village.destroy();

  const labels = Object.keys(data);
  const values = Object.values(data);

  charts.village = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels.map(l => l.replace("Sector", "").replace("Zone", "")), // Shorten labels for space
      datasets: [{
        data: values,
        backgroundColor: 'rgba(16, 185, 129, 0.25)',
        borderColor: 'var(--accent-teal)',
        borderWidth: 1.5,
        borderRadius: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } }
        },
        y: {
          grid: { color: 'rgba(16, 185, 129, 0.05)' },
          ticks: { color: '#94a3b8', font: { family: 'ui-monospace', size: 10 } }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

// Render Notifications Panel (Warning Logs & Approvals)
function renderNotificationsList() {
  const container = document.getElementById('dashboard-notifications-list');
  if (!container) return;
  container.innerHTML = '';

  // Generate notifications list dynamically
  const alerts = [
    { type: "error", msg: "Forest Clearance DENIED by DCF Gadchiroli for plot KN-FOR-606 due to wildlife buffer constraints.", time: "2 hours ago" },
    { type: "success", msg: "MIDC regional office completed boundary verification and handover for Core Plant plot KN-IND-101.", time: "4 hours ago" },
    { type: "warning", msg: "Water Lift License VIDC permission is pending review at Nagpur Office for riverfront block KN-RIV-303.", time: "1 day ago" },
    { type: "success", msg: "Title abstract search completed with zero partition disputes for logistics yard plot KN-HWY-505.", time: "1 day ago" },
    { type: "error", msg: "Construction block activated on boundary plot KN-FOR-607. Forest Conservation Act restriction applies.", time: "2 days ago" },
    { type: "info", msg: "Crop compensation valuation revised. Added crop buffer of ₹15 Lakhs for Patwardhan Farm KN-AGR-202.", time: "3 days ago" }
  ];

  alerts.forEach(alert => {
    const item = document.createElement('div');
    item.className = 'activity-item';
    
    // Style border and background based on type
    if (alert.type === "error") {
      item.style.borderLeft = "3.5px solid var(--status-hold)";
      item.style.background = "rgba(239, 68, 68, 0.03)";
    } else if (alert.type === "warning") {
      item.style.borderLeft = "3.5px solid var(--status-negotiation)";
      item.style.background = "rgba(245, 158, 11, 0.03)";
    } else if (alert.type === "success") {
      item.style.borderLeft = "3.5px solid var(--status-acquired)";
      item.style.background = "rgba(16, 185, 129, 0.03)";
    } else {
      item.style.borderLeft = "3.5px solid var(--status-due-diligence)";
    }

    item.innerHTML = `
      <div style="display:flex; flex-direction:column; width:100%; line-height:1.4;">
        <span style="font-size:11.5px; color:#f8fafc;">${alert.msg}</span>
        <span style="font-size:10px; color:var(--text-secondary); margin-top:4px;">${alert.time}</span>
      </div>
    `;
    container.appendChild(item);
  });
}

// Render Recent activity items into the dashboard panel
function renderActivityList() {
  const container = document.getElementById('dashboard-activity-list');
  if (!container) return;
  container.innerHTML = '';

  window.activityLog.forEach(log => {
    const item = document.createElement('div');
    item.className = 'activity-item';
    item.innerHTML = `
      <div class="activity-dot"></div>
      <div class="activity-details">
        <span class="activity-text"><strong>${log.user}</strong>: ${log.action}</span>
        <span class="activity-time">${log.timestamp}</span>
      </div>
    `;
    container.appendChild(item);
  });
}

// Log new activity globally
function logActivity(user, action) {
  const now = new Date();
  const formatTime = now.getFullYear() + '-' + 
                     String(now.getMonth() + 1).padStart(2, '0') + '-' + 
                     String(now.getDate()).padStart(2, '0') + ' ' + 
                     String(now.getHours()).padStart(2, '0') + ':' + 
                     String(now.getMinutes()).padStart(2, '0');
                     
  window.activityLog.unshift({
    timestamp: formatTime,
    user: user,
    action: action
  });

  if (window.activityLog.length > 30) {
    window.activityLog.pop();
  }
}

// Expose modules to window
window.renderDashboard = renderDashboard;
window.logActivity = logActivity;
