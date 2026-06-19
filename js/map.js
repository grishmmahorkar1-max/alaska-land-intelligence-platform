// Konsari Land Intelligence Platform - Map Module

let mapInstance = null;
let currentBasemap = 'satellite';
let parcelLayers = {}; // Holds references to Leaflet polygons by parcel.id
let activeParcelId = null;

// Tile Providers
const basemaps = {
  satellite: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
  }),
  street: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap, iPC, USGS, FAO, NPS, NRCAN, GeoBase, Kadaster NL, Ordnance Survey, Esri Japan, METI, Esri China (Hong Kong), and the GIS User Community'
  })
};

// Returns status color hex
function getStatusColor(status) {
  switch (status) {
    case "Available": return "#94a3b8";
    case "Due Diligence": return "#3b82f6";
    case "Negotiation": return "#f59e0b";
    case "Under Contract": return "#a855f7";
    case "Acquired": return "#10b981";
    case "Rejected": return "#ef4444";
    default: return "#94a3b8";
  }
}

// Format currency as Rupees Lakhs / Crores
function formatRupees(value) {
  if (value === 0) return "₹0 (Protected/Buffer)";
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2)} Cr`;
  } else if (value >= 100000) {
    return `₹${(value / 100000).toFixed(0)} Lakhs`;
  }
  return `₹${value.toLocaleString()}`;
}

// Initialize Leaflet Map
function initMap() {
  if (mapInstance) return;

  // Center map on Konsari Industrial Zone, Gadchiroli, Maharashtra, India
  mapInstance = L.map('leaflet-map', {
    zoomControl: false,
    minZoom: 10,
    maxZoom: 18
  }).setView([19.762, 79.812], 13.5);

  // Set default basemap
  basemaps.satellite.addTo(mapInstance);
  L.control.zoom({ position: 'topleft' }).addTo(mapInstance);

  // Bind basemap controls
  document.getElementById('layer-satellite').addEventListener('click', () => {
    switchBasemap('satellite');
  });
  document.getElementById('layer-street').addEventListener('click', () => {
    switchBasemap('street');
  });

  // Render all parcels on map
  renderMapParcels();

  // Initial list render
  filterAndRenderList();

  // Bind UI Filter Listeners
  document.getElementById('map-search').addEventListener('input', filterAndRenderList);
  document.getElementById('filter-region').addEventListener('change', filterAndRenderList);
  document.getElementById('filter-status').addEventListener('change', filterAndRenderList);

  // Bind drawer tabs
  const drawerTabs = document.querySelectorAll('.drawer-tabs .drawer-tab');
  drawerTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      drawerTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const subtabId = tab.getAttribute('data-drawer-tab');
      document.querySelectorAll('.drawer-subtab').forEach(pane => {
        pane.style.display = 'none';
      });
      document.getElementById(subtabId).style.display = 'block';
    });
  });

  // Drawer Close Button
  document.getElementById('drawer-close-btn').addEventListener('click', closeDetailsDrawer);

  // Generate LOI Button Click
  document.getElementById('generate-loi-btn').addEventListener('click', () => {
    if (activeParcelId) {
      window.openLOIModal(activeParcelId);
    }
  });
}

// Switch between Satellite and Street views
function switchBasemap(style) {
  if (currentBasemap === style) return;
  
  mapInstance.removeLayer(basemaps[currentBasemap]);
  basemaps[style].addTo(mapInstance);
  
  document.getElementById('layer-satellite').classList.toggle('active', style === 'satellite');
  document.getElementById('layer-street').classList.toggle('active', style === 'street');
  
  currentBasemap = style;
  window.showToast(`Switched map layer to ${style === 'satellite' ? 'Satellite imagery' : 'Terrain layout'}.`);
}

// Render GeoJSON-like Polygons for parcels
function renderMapParcels() {
  // Clear any existing parcel layers
  Object.values(parcelLayers).forEach(layer => mapInstance.removeLayer(layer));
  parcelLayers = {};

  window.alaskaParcels.forEach(parcel => {
    const color = getStatusColor(parcel.status);
    
    // Create Polygon
    const polygon = L.polygon(parcel.coordinates, {
      color: color,
      fillColor: color,
      fillOpacity: 0.35,
      weight: 2,
      opacity: 0.8,
      className: `parcel-poly-${parcel.id}`
    }).addTo(mapInstance);

    // Bind Tooltip
    polygon.bindTooltip(`<strong>${parcel.id}</strong>: ${parcel.name}`, {
      direction: 'top',
      sticky: true
    });

    // Interaction Events
    polygon.on('mouseover', function () {
      this.setStyle({
        fillOpacity: 0.6,
        weight: 3,
        color: '#ffffff'
      });
    });

    polygon.on('mouseout', function () {
      this.setStyle({
        fillOpacity: 0.35,
        weight: 2,
        color: color
      });
    });

    polygon.on('click', () => {
      selectParcel(parcel.id, true);
    });

    parcelLayers[parcel.id] = polygon;
  });
}

// Filters data and renders Left Sidebar Cards and handles map visibility
function filterAndRenderList() {
  const searchQuery = document.getElementById('map-search').value.toLowerCase().trim();
  const regionQuery = document.getElementById('filter-region').value;
  const statusQuery = document.getElementById('filter-status').value;

  const cardsContainer = document.getElementById('parcel-cards-list');
  cardsContainer.innerHTML = '';

  let matchCount = 0;

  window.alaskaParcels.forEach(parcel => {
    const matchesSearch = searchQuery === '' || 
                          parcel.id.toLowerCase().includes(searchQuery) ||
                          parcel.name.toLowerCase().includes(searchQuery) ||
                          parcel.owner.name.toLowerCase().includes(searchQuery);

    const matchesRegion = regionQuery === '' || parcel.region === regionQuery;
    const matchesStatus = statusQuery === '' || parcel.status === statusQuery;

    if (matchesSearch && matchesRegion && matchesStatus) {
      matchCount++;
      // Render left sidebar card
      const card = document.createElement('div');
      card.className = `parcel-card ${activeParcelId === parcel.id ? 'active' : ''}`;
      card.id = `sidebar-card-${parcel.id}`;
      card.innerHTML = `
        <div class="parcel-card-header">
          <span class="parcel-card-id">${parcel.id}</span>
          <span class="status-badge status-${parcel.status.toLowerCase().replace(' ', '-')}">${parcel.status}</span>
        </div>
        <div class="parcel-card-name">${parcel.name}</div>
        <div class="parcel-card-details">
          <div><i data-lucide="maximize" style="width: 12px; height: 12px;"></i> ${parcel.acreage} ac</div>
          <div><i data-lucide="indian-rupee" style="width: 12px; height: 12px;"></i> ${formatRupees(parcel.value)}</div>
          <div class="suitability-pill">
            <span>Suitability Score:</span>
            <span>${parcel.suitabilityScore}%</span>
          </div>
        </div>
      `;
      
      card.addEventListener('click', () => {
        selectParcel(parcel.id, true);
      });
      
      cardsContainer.appendChild(card);
      
      // Ensure polygon is on the map
      if (parcelLayers[parcel.id] && !mapInstance.hasLayer(parcelLayers[parcel.id])) {
        parcelLayers[parcel.id].addTo(mapInstance);
      }
    } else {
      // Hide polygon from map
      if (parcelLayers[parcel.id] && mapInstance.hasLayer(parcelLayers[parcel.id])) {
        mapInstance.removeLayer(parcelLayers[parcel.id]);
      }
    }
  });

  document.getElementById('list-summary-text').innerText = `Showing ${matchCount} of ${window.alaskaParcels.length} lands`;
  lucide.createIcons({ attrs: { class: 'lucide' } });
}

// Select a parcel, update list active class, zoom map, and open details drawer
function selectParcel(parcelId, zoomTo = true) {
  const parcel = window.alaskaParcels.find(p => p.id === parcelId);
  if (!parcel) return;

  activeParcelId = parcelId;

  // Highlight sidebar card
  document.querySelectorAll('.parcel-card').forEach(c => c.classList.remove('active'));
  const activeCard = document.getElementById(`sidebar-card-${parcelId}`);
  if (activeCard) {
    activeCard.classList.add('active');
    activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Highlight polygon on map
  Object.keys(parcelLayers).forEach(id => {
    const color = getStatusColor(window.alaskaParcels.find(p => p.id === id).status);
    parcelLayers[id].setStyle({
      color: color,
      weight: id === parcelId ? 3.5 : 2,
      opacity: id === parcelId ? 1 : 0.8
    });
    if (id === parcelId) {
      parcelLayers[id].bringToFront();
    }
  });

  // Pan/Zoom map
  if (zoomTo && mapInstance) {
    mapInstance.panTo(parcel.center);
  }

  // Populate Details Drawer
  populateDetailsDrawer(parcel);

  // Open Drawer
  document.getElementById('drawer-panel').classList.add('open');
}

// Populate drawer content fields
function populateDetailsDrawer(parcel) {
  document.getElementById('drawer-parcel-id').innerText = parcel.id;
  document.getElementById('drawer-parcel-name').innerText = parcel.name;
  
  // Info Tab fields
  document.getElementById('drawer-score').innerText = parcel.suitabilityScore;
  let feasibilityText = "Standard site specifications.";
  if (parcel.suitabilityScore >= 90) feasibilityText = "Highly viable. Clear industrial buffer boundaries.";
  else if (parcel.suitabilityScore >= 75) feasibilityText = "Moderate feasibility. Checked zoning classifications.";
  else if (parcel.suitabilityScore < 60) feasibilityText = "Regulatory constraints or forest buffer overlaps.";
  
  document.getElementById('drawer-feasibility').innerText = feasibilityText;
  document.getElementById('drawer-acreage').innerText = `${parcel.acreage.toLocaleString()} Acres`;
  document.getElementById('drawer-value').innerText = formatRupees(parcel.value);
  document.getElementById('drawer-zoning').innerText = parcel.zoning;
  document.getElementById('drawer-mineral').innerText = parcel.mineralRights;
  document.getElementById('drawer-water').innerText = parcel.waterRights;
  document.getElementById('drawer-soil').innerText = parcel.soilType;

  // Infrastructure List
  const infraContainer = document.getElementById('drawer-infrastructure');
  infraContainer.innerHTML = '';
  parcel.infrastructure.forEach(feat => {
    infraContainer.innerHTML += `
      <div class="metadata-item" style="grid-column: span 2; display: flex; flex-direction: row; align-items: center; gap: 8px;">
        <i data-lucide="check" style="color: var(--accent-teal); width: 14px; height: 14px;"></i>
        <span class="metadata-value" style="font-size:12px;">${feat}</span>
      </div>
    `;
  });

  // Owner Tab
  const ownerBox = document.getElementById('drawer-owner-box');
  ownerBox.innerHTML = `
    <div class="owner-name">${parcel.owner.name}</div>
    <div class="owner-type">${parcel.owner.type} Stakeholder</div>
    <div class="contact-detail"><i data-lucide="user" style="width: 14px; height: 14px;"></i> <span>Rep: ${parcel.owner.representative || 'None'}</span></div>
    <div class="contact-detail"><i data-lucide="phone" style="width: 14px; height: 14px;"></i> <span>${parcel.owner.phone}</span></div>
    <div class="contact-detail"><i data-lucide="mail" style="width: 14px; height: 14px;"></i> <span>${parcel.owner.email}</span></div>
    <div class="contact-detail"><i data-lucide="map-pin" style="width: 14px; height: 14px;"></i> <span style="font-size: 11px;">${parcel.owner.address}</span></div>
  `;

  // Drawer Documents List
  const docList = document.getElementById('drawer-docs-list');
  docList.innerHTML = '';
  if (parcel.documents && parcel.documents.length > 0) {
    parcel.documents.forEach(doc => {
      const docDiv = document.createElement('div');
      docDiv.className = 'drawer-doc-item';
      docDiv.innerHTML = `
        <div class="doc-info">
          <i data-lucide="file-text"></i>
          <div class="doc-meta">
            <span class="doc-name" title="${doc.name}">${doc.name}</span>
            <span class="doc-size">${doc.size}</span>
          </div>
        </div>
        <button class="doc-view-btn" onclick="window.viewDocumentSim('${doc.id}')"><i data-lucide="eye"></i></button>
      `;
      docList.appendChild(docDiv);
    });
  } else {
    docList.innerHTML = `<div style="font-size: 12px; color: var(--text-secondary); text-align: center; padding: 10px;">No legal files linked to this parcel yet.</div>`;
  }

  // History Timeline
  const timelineList = document.getElementById('drawer-timeline-list');
  timelineList.innerHTML = '';
  if (parcel.negotiationHistory && parcel.negotiationHistory.length > 0) {
    // Show newest history on top
    const sortedHistory = [...parcel.negotiationHistory].sort((a,b) => new Date(b.date) - new Date(a.date));
    sortedHistory.forEach(log => {
      const logDiv = document.createElement('div');
      logDiv.className = 'timeline-item';
      logDiv.innerHTML = `
        <div class="timeline-date">${log.date}</div>
        <div class="timeline-title">${log.action}</div>
        <div class="timeline-desc">${log.notes}</div>
        <div class="timeline-agent">Logged by: ${log.agent}</div>
      `;
      timelineList.appendChild(logDiv);
    });
  } else {
    timelineList.innerHTML = `<div style="font-size: 12px; color: var(--text-secondary); text-align: center; padding: 10px;">No timeline logs found.</div>`;
  }

  lucide.createIcons({ attrs: { class: 'lucide' } });
}

// Close details panel
function closeDetailsDrawer() {
  document.getElementById('drawer-panel').classList.remove('open');
  activeParcelId = null;
  // Reset highlighted polygons
  Object.keys(parcelLayers).forEach(id => {
    const color = getStatusColor(window.alaskaParcels.find(p => p.id === id).status);
    parcelLayers[id].setStyle({
      color: color,
      weight: 2,
      opacity: 0.8
    });
  });
  document.querySelectorAll('.parcel-card').forEach(c => c.classList.remove('active'));
}

// Expose modules to window
window.initMap = initMap;
window.selectParcel = selectParcel;
window.filterAndRenderList = filterAndRenderList;
window.renderMapParcels = renderMapParcels;
window.closeDetailsDrawer = closeDetailsDrawer;
window.getStatusColor = getStatusColor;
window.formatRupees = formatRupees;
