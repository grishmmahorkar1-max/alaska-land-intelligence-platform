// Konsari Land Intelligence Platform - Admin & Exporter Module

// Default security profiles
let currentRole = "Lead Land Agent";
let currentUser = "Rajiv Mehta";

function initAdmin() {
  setupRoleSwitcher();
  setupExporter();
  setupParcelForm();
}

function getCurrentRole() { return currentRole; }
function getCurrentUser() { return currentUser; }

// Switch profiles and alter security levels
function setupRoleSwitcher() {
  const roleButtons = document.querySelectorAll('.role-switcher-grid .role-btn');
  
  roleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      roleButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      currentRole = btn.getAttribute('data-role');
      const securityAlert = document.getElementById('admin-security-alert');
      const avatar = document.getElementById('user-avatar');
      const nameLabel = document.getElementById('user-display-name');
      const roleLabel = document.getElementById('user-display-role');
      const badgeLabel = document.getElementById('role-badge-text');

      switch (currentRole) {
        case "Lead Land Agent":
          currentUser = "Rajiv Mehta";
          avatar.innerText = "RM";
          avatar.style.borderColor = "var(--accent-gold)";
          nameLabel.innerText = "Rajiv Mehta";
          roleLabel.innerText = "Lead Land Agent";
          badgeLabel.innerText = "Lead Agent Mode";
          securityAlert.innerHTML = `<i data-lucide="info" style="display:inline-block; vertical-align:middle; width:14px; height:14px; margin-right:6px;"></i><span>Current profile (Lead Agent) possesses read/write permission to negotiation boards, documents and map markers.</span>`;
          break;
        case "Legal Counsel":
          currentUser = "Thomas Finch, Esq.";
          avatar.innerText = "TF";
          avatar.style.borderColor = "var(--accent-blue)";
          nameLabel.innerText = "Thomas Finch, Esq.";
          roleLabel.innerText = "Legal Representative";
          badgeLabel.innerText = "Legal Counsel";
          securityAlert.innerHTML = `<i data-lucide="info" style="display:inline-block; vertical-align:middle; width:14px; height:14px; margin-right:6px;"></i><span>Current profile (Legal Counsel) has write permissions for Document Uploads & Audits. Core parcel metadata is read-only.</span>`;
          break;
        case "Lloyds Metals Rep":
          currentUser = "Rohan Mehta";
          avatar.innerText = "RM";
          avatar.style.borderColor = "#94a3b8";
          nameLabel.innerText = "Rohan Mehta";
          roleLabel.innerText = "Lloyds Metals Rep";
          badgeLabel.innerText = "Read Only (Auditor)";
          securityAlert.innerHTML = `<i data-lucide="alert-octagon" style="display:inline-block; vertical-align:middle; width:14px; height:14px; margin-right:6px; color: var(--status-hold);"></i><span style="color:var(--status-hold);">Current profile (Lloyds Rep) has read-only permission to inspect surveys, acquisition maps, and logs. Writing features are locked.</span>`;
          break;
        case "Super Admin":
          currentUser = "Sarah Miller";
          avatar.innerText = "SM";
          avatar.style.borderColor = "var(--accent-teal)";
          nameLabel.innerText = "Sarah Miller";
          roleLabel.innerText = "Super Administrator";
          badgeLabel.innerText = "Full Root Access";
          securityAlert.innerHTML = `<i data-lucide="shield" style="display:inline-block; vertical-align:middle; width:14px; height:14px; margin-right:6px;"></i><span>Super Admin role possesses unlimited override control across GIS records, file tables, and logs.</span>`;
          break;
      }
      
      lucide.createIcons({ attrs: { class: 'lucide' } });
      window.showToast(`Switched user profile to: ${currentUser} (${currentRole})`, "success");
    });
  });
}

// Export Database records to CSV / JSON files
function setupExporter() {
  document.getElementById('export-csv-btn').addEventListener('click', () => {
    const data = window.alaskaParcels;
    
    let csvContent = "Plot ID,Name,Region,Status,Acreage,Value (Rupees),Zoning,Mineral Rights,Water Rights,Owner Name,Owner Rep,Latitude,Longitude\n";
    
    data.forEach(p => {
      const row = [
        `"${p.id}"`,
        `"${p.name}"`,
        `"${p.region}"`,
        `"${p.status}"`,
        p.acreage,
        p.value,
        `"${p.zoning}"`,
        `"${p.mineralRights}"`,
        `"${p.waterRights}"`,
        `"${p.owner.name}"`,
        `"${p.owner.representative || ''}"`,
        p.center[0],
        p.center[1]
      ];
      csvContent += row.join(",") + "\n";
    });

    window.downloadFile(csvContent, "alaska_consultancy_export.csv", "text/csv;charset=utf-8;");
    window.showToast("CSV Database Export generated.", "success");
  });

  document.getElementById('export-json-btn').addEventListener('click', () => {
    const parcels = window.alaskaParcels;
    const geojson = {
      type: "FeatureCollection",
      generator: "Alaska Consultancy Intelligence",
      features: parcels.map(p => ({
        type: "Feature",
        properties: {
          id: p.id,
          name: p.name,
          region: p.region,
          status: p.status,
          acreage: p.acreage,
          value: p.value,
          zoning: p.zoning,
          owner: p.owner.name,
          suitability: p.suitabilityScore
        },
        geometry: {
          type: "Polygon",
          coordinates: [p.coordinates.map(coord => [coord[1], coord[0]])]
        }
      }))
    };

    window.downloadFile(JSON.stringify(geojson, null, 2), "alaska_consultancy_geojson.json", "application/json;charset=utf-8;");
    window.showToast("GeoJSON Dataset Export generated.", "success");
  });
}

// Register New Land Parcel
function setupParcelForm() {
  const form = document.getElementById('parcel-editor-form');
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (currentRole === "Lloyds Metals Rep") {
      window.showToast("Access Denied: Lloyds Metals representatives cannot add land records.", "error");
      return;
    }
    if (currentRole === "Legal Counsel") {
      window.showToast("Access Denied: Legal Counsel cannot register new land plots.", "error");
      return;
    }

    const id = document.getElementById('form-id').value.trim().toUpperCase();
    
    const exists = window.alaskaParcels.some(p => p.id === id);
    if (exists) {
      window.showToast(`Error: Plot with ID ${id} already exists in database.`, "error");
      return;
    }

    const name = document.getElementById('form-name').value.trim();
    const region = document.getElementById('form-region').value;
    const status = document.getElementById('form-status').value;
    const acreage = parseInt(document.getElementById('form-acreage').value);
    const value = parseFloat(document.getElementById('form-value').value);
    const suitabilityScore = parseInt(document.getElementById('form-suitability').value);
    const zoning = document.getElementById('form-zoning').value.trim();
    const ownerName = document.getElementById('form-owner-name').value.trim();
    const ownerRep = document.getElementById('form-owner-rep').value.trim();
    const lat = parseFloat(document.getElementById('form-lat').value);
    const lng = parseFloat(document.getElementById('form-lng').value);

    // Auto-generate coordinates square polygon around center lat/lng (offset of 0.003 degrees for village scale)
    const offset = 0.003;
    const coordinates = [
      [lat + offset, lng - offset],
      [lat + offset, lng + offset],
      [lat - offset, lng + offset],
      [lat - offset, lng - offset]
    ];

    const newParcel = {
      id: id,
      name: name,
      region: region,
      status: status,
      acreage: acreage,
      value: value,
      suitabilityScore: suitabilityScore,
      zoning: zoning,
      mineralRights: "Fully Secured",
      waterRights: "Granted",
      infrastructure: ["Road Access", "Electrical Connection"],
      soilType: "Red Sandy Loam",
      center: [lat, lng],
      coordinates: coordinates,
      owner: {
        name: ownerName,
        type: "Individual",
        phone: "+91 94231 00000",
        email: "farmer@mahadistrict.in",
        address: "Konsari Village, Gadchiroli, Maharashtra",
        representative: ownerRep
      },
      negotiationHistory: [
        {
          date: new Date().toISOString().split('T')[0],
          agent: currentUser,
          action: "Database Registration",
          notes: `Registered land parcel on Konsari Consultancy network.`
        }
      ],
      documents: []
    };

    window.alaskaParcels.push(newParcel);
    window.logActivity(currentUser, `Registered new plot ${id} (${name}) in ${region}`);

    window.showToast(`Land Plot ${id} successfully registered on GIS Map.`, "success");
    form.reset();

    // Sync views
    if (window.renderMapParcels) window.renderMapParcels();
    if (window.filterAndRenderList) window.filterAndRenderList();
    if (window.renderDashboard) window.renderDashboard();
    if (window.renderKanbanBoard) window.renderKanbanBoard();
    if (window.renderDocumentsTable) window.renderDocumentsTable();
    
    // Navigate to map to inspect
    window.switchTab('tab-map');
    setTimeout(() => {
      window.selectParcel(id, true);
    }, 150);
  });
}

// Expose modules to window
window.initAdmin = initAdmin;
window.getCurrentRole = getCurrentRole;
window.getCurrentUser = getCurrentUser;
