// Konsari Land Intelligence Platform - Document Vault Module

function initDocuments() {
  renderDocumentsTable();
  populateParcelFilterDropdowns();
}

document.addEventListener('DOMContentLoaded', () => {
  setupDocumentEvents();
});

// Scans all parcels and aggregates documents
function getMasterDocumentsList() {
  const documents = [];
  window.alaskaParcels.forEach(parcel => {
    if (parcel.documents && parcel.documents.length > 0) {
      parcel.documents.forEach(doc => {
        documents.push({
          ...doc,
          parcelId: parcel.id,
          parcelName: parcel.name
        });
      });
    }
  });
  return documents.sort((a,b) => new Date(b.date) - new Date(a.date));
}

// Render Documents Table
function renderDocumentsTable() {
  const docs = getMasterDocumentsList();
  const tbody = document.getElementById('docs-table-body');
  tbody.innerHTML = '';

  const searchQuery = document.getElementById('doc-search').value.toLowerCase().trim();
  const parcelFilter = document.getElementById('doc-filter-parcel').value;

  let filteredCount = 0;

  docs.forEach(doc => {
    const matchesSearch = searchQuery === '' || doc.name.toLowerCase().includes(searchQuery);
    const matchesParcel = parcelFilter === '' || doc.parcelId === parcelFilter;

    if (matchesSearch && matchesParcel) {
      filteredCount++;
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div class="doc-name-cell">
            <i data-lucide="file-text"></i>
            <span>${doc.name}</span>
          </div>
        </td>
        <td>
          <a href="#" style="color: var(--accent-teal); text-decoration: none; font-weight: 500;" onclick="event.preventDefault(); window.navigateToParcel('${doc.parcelId}')">
            ${doc.parcelId} (${doc.parcelName})
          </a>
        </td>
        <td>${doc.date}</td>
        <td>${doc.size}</td>
        <td><span style="font-size:11px; padding:2px 6px; background:rgba(255,255,255,0.05); border-radius:4px; border:1px solid rgba(255,255,255,0.08);">${doc.type}</span></td>
        <td style="text-align: right;">
          <button class="doc-view-btn" onclick="window.viewDocumentSim('${doc.id}')" title="Preview Legal File">
            <i data-lucide="eye" style="width: 16px; height: 16px;"></i>
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    }
  });

  if (filteredCount === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-secondary); padding: 30px;">No documents found matching search criteria.</td></tr>`;
  }

  lucide.createIcons({ attrs: { class: 'lucide' } });
}

// Populate the parcel dropdown filters for document vault & upload form
function populateParcelFilterDropdowns() {
  const filterDropdown = document.getElementById('doc-filter-parcel');
  const uploadDropdown = document.getElementById('upload-parcel-select');
  
  const prevFilterVal = filterDropdown.value;
  
  filterDropdown.innerHTML = '<option value="">All Land Plots</option>';
  uploadDropdown.innerHTML = '';

  window.alaskaParcels.forEach(p => {
    filterDropdown.innerHTML += `<option value="${p.id}">${p.id} - ${p.name}</option>`;
    uploadDropdown.innerHTML += `<option value="${p.id}">${p.id} - ${p.name}</option>`;
  });

  filterDropdown.value = prevFilterVal;
}

// Bind Vault toolbar search filters & modal actions
function setupDocumentEvents() {
  document.getElementById('doc-search').addEventListener('input', renderDocumentsTable);
  document.getElementById('doc-filter-parcel').addEventListener('change', renderDocumentsTable);

  document.getElementById('upload-doc-trigger').addEventListener('click', () => {
    if (window.getCurrentRole() === "Lloyds Metals Rep") {
      window.showToast("Access Denied: Lloyds Metals representatives have read-only access to files.", "error");
      return;
    }
    
    populateParcelFilterDropdowns();
    document.getElementById('upload-modal').classList.add('open');
  });

  document.getElementById('upload-cancel-btn').addEventListener('click', closeUploadModal);
  document.getElementById('upload-modal-close-btn').addEventListener('click', closeUploadModal);

  const dropzone = document.getElementById('dropzone-box');
  dropzone.addEventListener('click', () => {
    const mockFiles = [
      "Satbara_Village_Konsari_No_412.pdf",
      "MIDC_Water_Allotment_Consent.pdf",
      "MPCB_Air_Consent_Renewal_2026.pdf",
      "BankOfBaroda_Title_Exclusivity.pdf",
      "GramPanchayat_NOC_DRI_Plant.pdf"
    ];
    const randomFile = mockFiles[Math.floor(Math.random() * mockFiles.length)];
    document.getElementById('upload-file-name').value = randomFile;
    window.showToast(`Selected file: ${randomFile}`);
  });

  document.getElementById('upload-submit-btn').addEventListener('click', handleMockUpload);
  document.getElementById('doc-modal-close-btn').addEventListener('click', closeDocModal);
  document.getElementById('doc-modal-close-btn2').addEventListener('click', closeDocModal);
  
  document.getElementById('doc-modal-download-btn').addEventListener('click', () => {
    window.showToast("Downloaded document copy to local system storage.", "success");
  });
}

function closeUploadModal() {
  document.getElementById('upload-modal').classList.remove('open');
  document.getElementById('upload-form').reset();
}

function closeDocModal() {
  document.getElementById('document-modal').classList.remove('open');
}

// Process new document registration
function handleMockUpload() {
  const parcelId = document.getElementById('upload-parcel-select').value;
  const fileName = document.getElementById('upload-file-name').value.trim();
  const fileCategory = document.getElementById('upload-file-type').value;

  if (fileName === '') {
    window.showToast("Please enter a document title or select a file", "error");
    return;
  }

  const parcel = window.alaskaParcels.find(p => p.id === parcelId);
  if (parcel) {
    const newDoc = {
      id: `doc-uploaded-${Date.now()}`,
      name: fileName,
      type: fileCategory,
      date: new Date().toISOString().split('T')[0],
      size: `${(Math.random() * 5 + 1).toFixed(1)} MB`
    };

    parcel.documents.unshift(newDoc);
    
    // Log Activity
    const userName = window.getCurrentUser();
    window.logActivity(userName, `Uploaded file ${fileName} to plot ${parcelId}`);
    
    parcel.negotiationHistory.unshift({
      date: newDoc.date,
      agent: userName,
      action: "Document Uploaded",
      notes: `Uploaded file '${fileName}' categorized as ${fileCategory}.`
    });

    window.showToast(`File '${fileName}' successfully added to database.`, "success");
    closeUploadModal();
    
    // Sync views
    renderDocumentsTable();
    if (window.renderMapParcels) window.renderMapParcels();
    if (window.filterAndRenderList) window.filterAndRenderList();
  }
}

// Generate realistic legal document content for viewer (Maharashtra Context)
function viewDocumentSim(docId) {
  let foundDoc = null;
  let foundParcel = null;

  window.alaskaParcels.forEach(p => {
    const doc = p.documents.find(d => d.id === docId);
    if (doc) {
      foundDoc = doc;
      foundParcel = p;
    }
  });

  if (!foundDoc) {
    window.showToast("Document not found", "error");
    return;
  }

  const modalTitle = document.getElementById('doc-modal-title');
  const legalContent = document.getElementById('doc-modal-legal-content');

  modalTitle.innerText = foundDoc.name;

  let bodyHTML = '';
  
  if (foundDoc.type.includes('7/12') || foundDoc.name.includes('Satbara')) {
    bodyHTML = `
      <div class="legal-header" style="font-family: Arial, sans-serif; font-size:13px;">
        <h1>महाराष्ट्र शासन (GOVERNMENT OF MAHARASHTRA)</h1>
        <h2>गाव नमुना ७ (Village Form VII) & गाव नमुना १२ (Village Form XII)</h2>
        <h3>अधिकार अभिलेख (RECORD OF RIGHTS & TENANCY EXTRACT)</h3>
        <p style="margin-top: 10px; font-size:11px;">District: <strong>Gadchiroli</strong> | Taluka: <strong>Chamorshi</strong> | Village: <strong>Konsari</strong></p>
      </div>
      
      <div style="border: 2px solid #0f172a; margin-top:20px; font-family: monospace; font-size:12px; color:#0f172a; padding:15px; background:#fff;">
        <table style="width:100%; border-collapse:collapse; margin-bottom:15px;">
          <tr>
            <td style="border: 1px solid #000; padding:6px; width:50%;"><strong>Bhumapan Kramank (Survey No):</strong> ${foundParcel.id.replace('KN-', '')}</td>
            <td style="border: 1px solid #000; padding:6px;"><strong>Hissa No (Sub-division):</strong> 2A</td>
          </tr>
          <tr>
            <td style="border: 1px solid #000; padding:6px;"><strong>Class (Bhudharana Paddhati):</strong> Class 1 (Occupant)</td>
            <td style="border: 1px solid #000; padding:6px;"><strong>Area (Hectares-Ares):</strong> ${(foundParcel.acreage * 0.4047).toFixed(2)} Ha</td>
          </tr>
        </table>
        
        <div style="font-weight:bold; margin-bottom:6px; border-bottom:1px solid #000;">गाव नमुना ७ (FORM VII - OWNERSHIP RECORDS)</div>
        <p style="margin-bottom:8px;"><strong>Khatadar / Land Owner Name:</strong> ${foundParcel.owner.name}</p>
        <p style="margin-bottom:8px;"><strong>Local Representative:</strong> ${foundParcel.owner.representative || 'None'}</p>
        <p style="margin-bottom:8px;"><strong>Valuation Assessed:</strong> ${window.formatRupees(foundParcel.value)}</p>
        <p style="margin-bottom:15px;"><strong>Other Liabilities / Bank Loans:</strong> State Bank of India agricultural mortgage (Token outstanding: ₹14,500)</p>

        <div style="font-weight:bold; margin-bottom:6px; border-bottom:1px solid #000;">गाव नमुना १२ (FORM XII - CROPPING & CULTIVATION DETAILS)</div>
        <table style="width:100%; border-collapse:collapse; font-size:11px;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="border: 1px solid #000; padding:4px;">Season</th>
              <th style="border: 1px solid #000; padding:4px;">Crop Name</th>
              <th style="border: 1px solid #000; padding:4px;">Cultivated Area</th>
              <th style="border: 1px solid #000; padding:4px;">Irrigation Method</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #000; padding:4px;">Kharif</td>
              <td style="border: 1px solid #000; padding:4px;">Cotton / Sugarcane</td>
              <td style="border: 1px solid #000; padding:4px;">Fully Cultivated</td>
              <td style="border: 1px solid #000; padding:4px;">Canal Irrigation / Well</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div style="font-size:11px; text-align:center; margin-top:20px; font-family: sans-serif;">
        <p>This is a digitally certified copy generated on behalf of the Sub-Divisional Officer (SDO), Chamorshi.</p>
      </div>
    `;
  } else if (foundDoc.type.includes('MIDC') || foundDoc.name.includes('MIDC')) {
    bodyHTML = `
      <div class="legal-header">
        <h1>MAHARASHTRA INDUSTRIAL DEVELOPMENT CORPORATION</h1>
        <h2>(A Government of Maharashtra Undertaking)</h2>
        <p style="margin-top: 10px; font-size:11px;">MIDC Regional Office, Chandrapur division</p>
      </div>
      <div class="legal-section">
        <p><strong>ALLOTMENT REFERENCE:</strong> MIDC/RO-CH/KN/${foundParcel.id}/2025</p>
        <p><strong>ALLOTTEE:</strong> Lloyds Metals and Energy Limited (Konsari DRI expansion project)</p>
        <p><strong>SUBJECT:</strong> Allotment of Industrial Plot No. <strong>${foundParcel.id}</strong> in the Konsari Industrial Growth Centre.</p>
      </div>
      <div class="legal-section">
        <div class="legal-section-title">1. LEASE DETAILS</div>
        <p>In consideration of the premium of <strong>${window.formatRupees(foundParcel.value)}</strong> deposited by the Allottee, the Corporation hereby agrees to lease the land measuring <strong>${foundParcel.acreage} Acres</strong> for a period of <strong>95 Years</strong>, commencing from the allotment date.</p>
      </div>
      <div class="legal-section">
        <div class="legal-section-title">2. CONDITIONS & COMPLIANCE</div>
        <p>The Allottee shall set up the steel Direct Reduced Iron (DRI) plant infrastructure, administrative offices, and pollution containment structures in accordance with MIDC engineering codes. Possession will be handed over subject to clear MPCB Consent clearances.</p>
      </div>
      <div class="legal-signature-grid">
        <div class="legal-signature-line">
          <p>For MIDC Authority: <strong>S. K. Pathak</strong></p>
          <p>Regional Officer, MIDC</p>
        </div>
        <div class="legal-signature-line">
          <p>For Lloyds Metals: <strong>Rajiv Mehta</strong></p>
          <p>Lead Land Officer, AC</p>
        </div>
      </div>
    `;
  } else if (foundDoc.type.includes('MPCB') || foundDoc.name.includes('MPCB')) {
    bodyHTML = `
      <div class="legal-header">
        <h1>MAHARASHTRA POLLUTION CONTROL BOARD</h1>
        <h2>CONSENT TO ESTABLISH / OPERATE</h2>
        <p style="margin-top: 10px; font-size:11px;">Regional Office, Chandrapur Division, Maharashtra</p>
      </div>
      <div class="legal-section">
        <p><strong>CONSENT REF NO:</strong> MPCB/CONSENT/CH-3044/2026</p>
        <p><strong>APPLICANT:</strong> Lloyds Metals and Energy Ltd (Konsari Project)</p>
        <p><strong>REGULATORY STATUTE:</strong> Under Section 25 of the Water Act 1974 & Section 21 of the Air Act 1981.</p>
      </div>
      <div class="legal-section">
        <div class="legal-section-title">1. LICENSING PARAMETERS</div>
        <p>Consent is hereby granted to establish the heavy industrial steel production, DRI kiln, and sorting facility at plot <strong>${foundParcel.id} (${foundParcel.name})</strong>, Gadchiroli, Maharashtra.</p>
      </div>
      <div class="legal-section">
        <div class="legal-section-title">2. EMISSION & WATER STANDARDS</div>
        <p>The applicant shall construct a Zero Liquid Discharge (ZLD) effluent treatment structure. Chimney stacks must exceed 65 meters with online ESP tracking systems connected to central servers.</p>
      </div>
      <div class="legal-signature-grid">
        <div class="legal-signature-line">
          <p>Board Approved: <strong>Shri M. R. Gaikwad</strong></p>
          <p>Chief Environmental Engineer, MPCB</p>
        </div>
      </div>
    `;
  } else {
    // Title Report / General
    bodyHTML = `
      <div class="legal-header">
        <h1>TITLE CLEARANCE CERTIFICATE</h1>
        <h2>In the Court of Civil Judge, Chamorshi Sub-Division</h2>
      </div>
      <div class="legal-section">
        <p><strong>CASE REF:</strong> TITLE-CLR-${foundParcel.id}/2026</p>
        <p><strong>SUBJECT PLOT:</strong> ${foundParcel.id} - ${foundParcel.name}</p>
        <p><strong>REGISTERED OWNER:</strong> ${foundParcel.owner.name}</p>
      </div>
      <div class="legal-section">
        <div class="legal-section-title">1. COURT FINDINGS</div>
        <p>Upon reviewing the revenue maps, ancestral inheritance logs, and registration registers, this court certifies that the title of land plot <strong>${foundParcel.id}</strong> is clear, marketable, and free from any active partition suits or legal encumbrances.</p>
      </div>
      <div class="legal-signature-grid">
        <div class="legal-signature-line">
          <p>Assessed by: <strong>Thomas Finch, Esq.</strong></p>
          <p>Legal Counsel, Maharashtra Desk</p>
        </div>
      </div>
    `;
  }

  legalContent.innerHTML = bodyHTML;
  document.getElementById('document-modal').classList.add('open');
}

// Navigates directly to Map Tab and zooms to a specific parcel
function navigateToParcel(parcelId) {
  window.switchTab('tab-map');
  setTimeout(() => {
    window.selectParcel(parcelId, true);
  }, 100);
}

// Expose modules to window
window.initDocuments = initDocuments;
window.renderDocumentsTable = renderDocumentsTable;
window.viewDocumentSim = viewDocumentSim;
window.navigateToParcel = navigateToParcel;
