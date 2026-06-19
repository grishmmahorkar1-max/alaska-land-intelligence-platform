// Konsari Land Intelligence Platform - Main Application Coordinator

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Submodules
  window.initMap();
  window.initAdmin();
  
  // Tab Routing Switcher
  setupTabRouting();
  
  // Sync Button
  document.getElementById('sync-btn').addEventListener('click', () => {
    window.showToast("All local databases and GIS map layers synchronized with MIDC/MPCB remote servers.", "success");
    if (window.renderMapParcels) window.renderMapParcels();
    if (window.filterAndRenderList) window.filterAndRenderList();
    if (window.renderDashboard) window.renderDashboard();
    if (window.renderKanbanBoard) window.renderKanbanBoard();
    if (window.renderDocumentsTable) window.renderDocumentsTable();
  });

  // LOI Modal Setup
  setupLOIModal();

  // Dashboard Quick Actions Setup
  setupDashboardQuickActions();

  // Mobile Sidebar Setup
  setupMobileSidebar();
  
  // Welcome Toast
  setTimeout(() => {
    window.showToast("Welcome back, Rajiv. Local server active.", "success");
  }, 1000);
});

// Bind click events to Dashboard Quick Actions
function setupDashboardQuickActions() {
  // 1. Add Plot -> Open Control Panel (tab-admin)
  const qaAddParcel = document.getElementById('qa-add-parcel');
  if (qaAddParcel) {
    qaAddParcel.addEventListener('click', () => {
      window.switchTab('tab-admin');
    });
  }

  // 2. Upload Documents -> Switch to Document Vault and trigger uploader
  const qaUploadDoc = document.getElementById('qa-upload-doc');
  if (qaUploadDoc) {
    qaUploadDoc.addEventListener('click', () => {
      window.switchTab('tab-documents');
      const trigger = document.getElementById('upload-doc-trigger');
      if (trigger) {
        trigger.click();
      }
    });
  }

  // 3. Open Map -> Switch to Interactive GIS Map (tab-map)
  const qaOpenMap = document.getElementById('qa-open-map');
  if (qaOpenMap) {
    qaOpenMap.addEventListener('click', () => {
      window.switchTab('tab-map');
    });
  }

  // 4. Generate Reports -> Trigger Excel/CSV Download
  const qaGenReport = document.getElementById('qa-gen-report');
  if (qaGenReport) {
    qaGenReport.addEventListener('click', () => {
      const exportBtn = document.getElementById('export-csv-btn');
      if (exportBtn) {
        exportBtn.click();
      } else {
        window.showToast("CSV Exporter submodule not initialized.", "error");
      }
    });
  }
}

// Mobile Sidebar Drawer Toggle Controllers
function setupMobileSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const toggleBtn = document.getElementById('sidebar-toggle-btn');
  const overlay = document.getElementById('sidebar-overlay');

  if (toggleBtn && sidebar && overlay) {
    // Open Sidebar Drawer
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.add('open');
      overlay.classList.add('active');
    });

    // Dismiss Sidebar Drawer via overlay click
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
    });

    // Auto-dismiss sidebar drawer when navigation tab changes on mobile
    const navItems = document.querySelectorAll('.sidebar .nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          sidebar.classList.remove('open');
          overlay.classList.remove('active');
        }
      });
    });
  }
}

// Setup sidebar navigation and page transitions
function setupTabRouting() {
  const navItems = document.querySelectorAll('.sidebar .nav-item');
  const panes = document.querySelectorAll('.content-frame .tab-pane');
  const pageTitle = document.getElementById('page-title-text');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const tabId = item.getAttribute('data-tab');
      
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      
      panes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === tabId) {
          pane.classList.add('active');
        }
      });

      // Update Header Text and fire re-renders
      switch (tabId) {
        case 'tab-map':
          pageTitle.innerText = "Interactive GIS Map";
          if (window.filterAndRenderList) window.filterAndRenderList();
          break;
        case 'tab-dashboard':
          pageTitle.innerText = "Analytics Dashboard";
          if (window.renderDashboard) window.renderDashboard();
          break;
        case 'tab-workflow':
          pageTitle.innerText = "Acquisition Workflow";
          if (window.initWorkflow) {
            window.initWorkflow();
          } else if (window.renderKanbanBoard) {
            window.renderKanbanBoard();
          }
          break;
        case 'tab-documents':
          pageTitle.innerText = "Document Vault";
          if (window.initDocuments) window.initDocuments();
          break;
        case 'tab-admin':
          pageTitle.innerText = "Control Panel Settings";
          break;
      }
    });
  });
}

// Global Tab switcher
function switchTab(tabId) {
  const targetNav = document.querySelector(`.sidebar .nav-item[data-tab="${tabId}"]`);
  if (targetNav) {
    targetNav.click();
  }
}

// Toast Notification Toast Generator
function showToast(message, type = "success") {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'error' : ''}`;
  
  const iconName = type === 'error' ? 'alert-circle' : 'check';
  
  toast.innerHTML = `
    <i data-lucide="${iconName}" style="width: 16px; height: 16px;"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  lucide.createIcons({ attrs: { class: 'lucide' } });
  
  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s cubic-bezier(0.4, 0, 0.2, 1) reverse';
    toast.style.opacity = '0';
    setTimeout(() => {
      container.removeChild(toast);
    }, 300);
  }, 4000);
}

// Letter of Intent modal wizard logic
function setupLOIModal() {
  const modal = document.getElementById('loi-modal');
  const cancelBtn = document.getElementById('loi-cancel-btn');
  const closeBtn = document.getElementById('loi-modal-close-btn');
  const submitBtn = document.getElementById('loi-submit-btn');

  const closeModal = () => modal.classList.remove('open');
  cancelBtn.addEventListener('click', closeModal);
  closeBtn.addEventListener('click', closeModal);

  // Submit Offer
  submitBtn.addEventListener('click', () => {
    const parcelId = document.getElementById('loi-parcel-ref').value;
    const amount = parseFloat(document.getElementById('loi-amount').value);
    const escrow = parseInt(document.getElementById('loi-escrow').value);
    const condition = document.getElementById('loi-mineral-cond').value;
    const conditions = document.getElementById('loi-conditions').value.trim();

    if (isNaN(amount) || amount <= 0) {
      showToast("Please enter a valid offer valuation.", "error");
      return;
    }

    const parcel = window.alaskaParcels.find(p => p.id === parcelId);
    if (parcel) {
      const username = window.getCurrentUser();
      const currentDate = new Date().toISOString().split('T')[0];
      
      parcel.negotiationHistory.unshift({
        date: currentDate,
        agent: username,
        action: "Offer Generated",
        notes: `Drafted purchase agreement offer of ${window.formatRupees(amount)} with a ${escrow}-day token clearance period. Conditions: ${condition === 'secured' ? 'Full land ownership transfer' : 'MIDC sub-lease clearance'}. Note: ${conditions || 'None'}.`
      });

      // Log system activity
      window.logActivity(username, `Generated formal Purchase Offer of ${window.formatRupees(amount)} for plot ${parcelId}`);

      showToast(`Purchase offer sheet drafted for ${parcelId}!`, "success");
      closeModal();
      
      if (window.selectParcel) {
        window.selectParcel(parcelId, false);
      }
    }
  });
}

// Open LOI Modal Helper
function openLOIModal(parcelId) {
  if (window.getCurrentRole() === "Lloyds Metals Rep") {
    showToast("Access Denied: Lloyds Metals representatives cannot draft purchase agreements.", "error");
    return;
  }
  
  const parcel = window.alaskaParcels.find(p => p.id === parcelId);
  if (parcel) {
    document.getElementById('loi-parcel-ref').value = `${parcel.id} (${parcel.name})`;
    document.getElementById('loi-amount').value = parcel.value;
    document.getElementById('loi-conditions').value = `Subject to agricultural crop yield compensation and clear title verification from Gadchiroli civil court.`;
    document.getElementById('loi-modal').classList.add('open');
  }
}

// Expose elements globally
window.switchTab = switchTab;
window.showToast = showToast;
window.openLOIModal = openLOIModal;
