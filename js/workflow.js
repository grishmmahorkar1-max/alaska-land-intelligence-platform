// Konsari Land Intelligence Platform - Workflow (Kanban) Module

function initWorkflow() {
  renderKanbanBoard();
  setupDragAndDrop();

  // Add Pipeline Button
  document.getElementById('new-pipeline-parcel-btn').addEventListener('click', () => {
    window.switchTab('tab-admin');
    window.showToast("Use the registration form to add new land plots into the pipeline.");
  });
}

// Render Kanban columns with appropriate cards
function renderKanbanBoard() {
  const parcels = window.alaskaParcels;

  // Clear all containers
  const containers = {
    "Available": document.getElementById('cards-available'),
    "Due Diligence": document.getElementById('cards-due-diligence'),
    "Negotiation": document.getElementById('cards-negotiation'),
    "Under Contract": document.getElementById('cards-under-contract'),
    "Acquired": document.getElementById('cards-acquired')
  };

  Object.values(containers).forEach(el => {
    if (el) el.innerHTML = '';
  });

  // Keep track of counts for columns
  const counts = {
    "Available": 0,
    "Due Diligence": 0,
    "Negotiation": 0,
    "Under Contract": 0,
    "Acquired": 0
  };

  parcels.forEach(parcel => {
    // Map Rejected status to Negotiation column but styled as rejected
    let targetColumn = parcel.status;
    if (parcel.status === "Rejected") {
      targetColumn = "Negotiation";
    }

    const container = containers[targetColumn];
    if (!container) return;

    counts[targetColumn]++;

    const card = document.createElement('div');
    card.className = 'kanban-card';
    card.setAttribute('draggable', 'true');
    card.setAttribute('data-id', parcel.id);
    
    // Add custom class if Rejected
    if (parcel.status === "Rejected") {
      card.style.borderLeft = "4px solid var(--status-hold)";
    } else {
      card.style.borderLeft = `4px solid var(--status-${parcel.status.toLowerCase().replace(' ', '-')})`;
    }

    card.innerHTML = `
      <div class="kanban-card-id">${parcel.id}</div>
      <div class="kanban-card-name">${parcel.name}</div>
      <div style="font-size: 11px; color: var(--text-secondary); margin-bottom: 6px;">
        Sector: ${parcel.region}
      </div>
      ${parcel.status === "Rejected" ? `<div style="font-size:10px; font-weight:bold; color:var(--status-hold); margin-bottom: 8px;"><i data-lucide="alert-triangle" style="width:10px; height:10px; display:inline;"></i> REJECTED</div>` : ''}
      <div class="kanban-card-meta">
        <span>${parcel.acreage} ac</span>
        <span class="kanban-card-value">${window.formatRupees(parcel.value)}</span>
      </div>
    `;

    // Click handler to inspect on map
    card.addEventListener('click', (e) => {
      if (e.offsetX === 0) return; 
      
      window.switchTab('tab-map');
      setTimeout(() => {
        window.selectParcel(parcel.id, true);
      }, 100);
    });

    // Drag start listener
    card.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', parcel.id);
      card.style.opacity = '0.4';
    });

    card.addEventListener('dragend', () => {
      card.style.opacity = '1';
    });

    container.appendChild(card);
  });

  // Update counts in header badges
  Object.keys(counts).forEach(status => {
    const col = document.querySelector(`.kanban-column[data-status="${status}"]`);
    if (col) {
      col.querySelector('.column-count').innerText = counts[status];
    }
  });

  lucide.createIcons({ attrs: { class: 'lucide' } });
}

// Setup drag listeners for Kanban columns
function setupDragAndDrop() {
  const columns = document.querySelectorAll('.kanban-column');

  columns.forEach(col => {
    col.addEventListener('dragover', (e) => {
      e.preventDefault();
      col.classList.add('drag-over');
    });

    col.addEventListener('dragleave', () => {
      col.classList.remove('drag-over');
    });

    col.addEventListener('drop', (e) => {
      e.preventDefault();
      col.classList.remove('drag-over');

      const parcelId = e.dataTransfer.getData('text/plain');
      const targetStatus = col.getAttribute('data-status');
      
      // Update parcel
      const parcel = window.alaskaParcels.find(p => p.id === parcelId);
      if (parcel) {
        // Enforce user permission checks if necessary
        const currentRole = window.getCurrentRole();
        if (currentRole === "Lloyds Metals Rep") {
          window.showToast("Access Denied: Lloyds Metals representatives have read-only access to workflow pipelines.", "error");
          return;
        }

        const oldStatus = parcel.status;
        if (oldStatus === targetStatus) return;

        // Perform status update
        parcel.status = targetStatus;

        // Log this state change in timeline history
        const userName = window.getCurrentUser();
        parcel.negotiationHistory.unshift({
          date: new Date().toISOString().split('T')[0],
          agent: userName,
          action: "Pipeline Move",
          notes: `Moved status from ${oldStatus} to ${targetStatus} via Kanban board.`
        });

        // Log system activity
        window.logActivity(userName, `Moved land plot ${parcel.id} from ${oldStatus} to ${targetStatus}`);

        // Re-render
        renderKanbanBoard();
        window.showToast(`Updated status of ${parcel.id} to ${targetStatus}.`);

        // Sync other tabs
        if (window.renderMapParcels) window.renderMapParcels();
        if (window.filterAndRenderList) window.filterAndRenderList();
        if (window.renderDashboard) window.renderDashboard();
      }
    });
  });
}

// Expose modules to window
window.initWorkflow = initWorkflow;
window.renderKanbanBoard = renderKanbanBoard;
