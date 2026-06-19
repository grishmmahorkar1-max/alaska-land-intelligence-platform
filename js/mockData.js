// Konsari Land Intelligence Platform - Local Maharashtra Database

const alaskaParcels = [
  {
    id: "KN-IND-101",
    name: "MIDC Konsari Phase 1 (Core Plant)",
    region: "Konsari DRI Plant Zone",
    acreage: 240,
    status: "Acquired",
    value: 48000000, // ₹4.80 Crore
    suitabilityScore: 98,
    zoning: "Industrial (MIDC Zone)",
    mineralRights: "Fully Secured",
    waterRights: "Granted (Wainganga Intake)",
    infrastructure: ["NH-353C Access", "Power Substation Hookup", "Wainganga Pipeline", "Broadband Fiber"],
    soilType: "Red Gravelly Soil (High Load Capacity)",
    center: [19.771, 79.814],
    coordinates: [
      [19.774, 79.811],
      [19.774, 79.817],
      [19.768, 79.817],
      [19.768, 79.811]
    ],
    owner: {
      name: "Maharashtra Industrial Development Corp",
      type: "State Authority",
      phone: "+91 22-26870054",
      email: "ro.chandrapur@midcindia.org",
      address: "MIDC Regional Office, Udyog Bhawan, Chandrapur, MH 442401",
      representative: "Shri S. K. Pathak (Regional Officer)"
    },
    negotiationHistory: [
      { date: "2025-06-10", agent: "Rajiv Mehta", action: "Allotment Letter", notes: "Received MIDC official plot allotment letter for Lloyds Metals expansion." },
      { date: "2025-10-15", agent: "Legal Team", action: "Agreement to Lease", notes: "Executed 95-year lease agreement with MIDC. Fully registered at Chamorshi Sub-Registrar." },
      { date: "2026-02-12", agent: "Rajiv Mehta", action: "Possession Handover", notes: "MIDC engineers demarcated boundary and handed over possession." }
    ],
    documents: [
      { id: "doc-kn-101-1", name: "MIDC_Allotment_KN-IND-101.pdf", type: "MIDC Allotment", date: "2025-06-12", size: "3.4 MB" },
      { id: "doc-kn-101-2", name: "Satbara_7-12_KN-IND-101.pdf", type: "7/12 Extract", date: "2026-01-20", size: "1.2 MB" },
      { id: "doc-kn-101-3", name: "MPCB_Consent_to_Establish.pdf", type: "MPCB Clearance", date: "2025-08-15", size: "5.7 MB" }
    ]
  },
  {
    id: "KN-AGR-202",
    name: "Patwardhan Agricultural Tract",
    region: "Konsari Village Outskirts",
    acreage: 85,
    status: "Negotiation",
    value: 12500000, // ₹1.25 Crore
    suitabilityScore: 84,
    zoning: "General Agriculture",
    mineralRights: "Lease Option",
    waterRights: "Well & Canal Access",
    infrastructure: ["Local Road Connection", "MSEDCL Agriculture Feeder Line"],
    soilType: "Deep Black Cotton Soil",
    center: [19.758, 79.805],
    coordinates: [
      [19.761, 79.802],
      [19.761, 79.808],
      [19.755, 79.808],
      [19.755, 79.802]
    ],
    owner: {
      name: "Rajesh Ramrao Patwardhan",
      type: "Individual Farmer",
      phone: "+91 94231 55609",
      email: "rajesh.patwardhan.konsari@gmail.com",
      address: "Gram Panchayat Ward 2, Konsari Village, Chamorshi Taluka, Gadchiroli 442603",
      representative: "Rajesh Patwardhan (Self Owner)"
    },
    negotiationHistory: [
      { date: "2026-03-01", agent: "Rajiv Mehta", action: "Farmer Meeting", notes: "Met Patwardhan family. Offered ₹1.1 Crore. Family requested standard crop compensation value for existing cotton harvest." },
      { date: "2026-04-18", agent: "Amit Sharma", action: "Valuation Survey", notes: "Conducted crop valuation. Cotton crops valued at additional ₹15 Lakhs." },
      { date: "2026-06-05", agent: "Rajiv Mehta", action: "Revised Offer", notes: "Sent updated package offer of ₹1.25 Crore including crop buffer. Awaiting confirmation." }
    ],
    documents: [
      { id: "doc-kn-202-1", name: "Satbara_7-12_Patwardhan_Tract.pdf", type: "7/12 Extract", date: "2026-03-05", size: "2.1 MB" },
      { id: "doc-kn-202-2", name: "Title_Clearance_Patwardhan.pdf", type: "Title Report", date: "2026-04-20", size: "4.8 MB" }
    ]
  },
  {
    id: "KN-RIV-303",
    name: "Wainganga Intake Channel Block",
    region: "Wainganga River Corridor",
    acreage: 45,
    status: "Due Diligence",
    value: 9500000, // ₹95 Lakhs
    suitabilityScore: 92,
    zoning: "General Agriculture (River Basin)",
    mineralRights: "None",
    waterRights: "Intake Rights Pending",
    infrastructure: ["Unimproved Track", "Wainganga River Shoreline"],
    soilType: "Alluvial Sandy Silt",
    center: [19.768, 79.795],
    coordinates: [
      [19.771, 79.792],
      [19.771, 79.798],
      [19.765, 79.798],
      [19.765, 79.792]
    ],
    owner: {
      name: "Sanjay Haribhau Deshmukh",
      type: "Individual Farmer",
      phone: "+91 98902 44321",
      email: "sanjay.desh.chamorshi@rediffmail.com",
      address: "Ashti Road, Chamorshi Taluka, Gadchiroli 442603",
      representative: "Sanjay Deshmukh (Owner)"
    },
    negotiationHistory: [
      { date: "2026-04-10", agent: "Rajiv Mehta", action: "LOI Sent", notes: "Sent LOI to acquire riverfront parcel for installing Lloyds Metals water pump station." },
      { date: "2026-05-20", agent: "Legal Team", action: "Water Permission Audit", notes: "Applying for water lift permission from Vidarbha Irrigation Development Corporation (VIDC)." }
    ],
    documents: [
      { id: "doc-kn-303-1", name: "Satbara_7-12_KN-RIV-303.pdf", type: "7/12 Extract", date: "2026-04-12", size: "1.9 MB" },
      { id: "doc-kn-303-2", name: "VIDC_Intake_Application.pdf", type: "State Application", date: "2026-05-18", size: "3.2 MB" }
    ]
  },
  {
    id: "KN-VIL-404",
    name: "Konsari Village South Extension",
    region: "Konsari Village Outskirts",
    acreage: 120,
    status: "Available",
    value: 18000000, // ₹1.80 Crore
    suitabilityScore: 68,
    zoning: "Residential Buffer Zone",
    mineralRights: "Unavailable",
    waterRights: "Well Water Hookup",
    infrastructure: ["Local Asphalt Road", "Electrical Grid Outlet"],
    soilType: "Red Sandy Clay",
    center: [19.745, 79.811],
    coordinates: [
      [19.748, 79.808],
      [19.748, 79.814],
      [19.742, 79.814],
      [19.742, 79.808]
    ],
    owner: {
      name: "Konsari Gram Panchayat",
      type: "Local Authority",
      phone: "+91 7135-233044",
      email: "sarpanch.konsari@gadchiroli.gov.in",
      address: "Gram Panchayat Office, Konsari Village, Maharashtra",
      representative: "Smt. Vandana Gawde (Sarpanch)"
    },
    negotiationHistory: [
      { date: "2026-05-15", agent: "Rajiv Mehta", action: "Initial Assessment", notes: "Identified village extension parcel. High relocation risks due to residential zoning. Low priority for factory expansions." }
    ],
    documents: [
      { id: "doc-kn-404-1", name: "Panchayat_NOC_Template.pdf", type: "NOC Copy", date: "2026-05-16", size: "1.1 MB" }
    ]
  },
  {
    id: "KN-HWY-505",
    name: "Chamorshi Road Logistics Plot",
    region: "Chamorshi Highway Sector",
    acreage: 150,
    status: "Under Contract",
    value: 29000000, // ₹2.90 Crore
    suitabilityScore: 94,
    zoning: "Industrial / Commercial Use",
    mineralRights: "Fully Secured",
    waterRights: "Granted",
    infrastructure: ["NH-353C Frontage", "High Voltage Power Lines", "MSEDCL Grid"],
    soilType: "Sandy Gravelly Till",
    center: [19.782, 79.825],
    coordinates: [
      [19.785, 79.822],
      [19.785, 79.828],
      [19.779, 79.828],
      [19.779, 79.822]
    ],
    owner: {
      name: "Vidarbha Mining & Logistics Ltd",
      type: "Corporate",
      phone: "+91 712-2520941",
      email: "landdev@vidarbhalogistics.com",
      address: "42 Wardha Rd, Ramdaspeth, Nagpur, MH 440010",
      representative: "Shri Ashok Goel (Director)"
    },
    negotiationHistory: [
      { date: "2026-01-20", agent: "Rajiv Mehta", action: "Option Agreement", notes: "Signed preliminary purchase option agreement for warehouse yard construction." },
      { date: "2026-04-11", agent: "Legal Team", action: "Title Clearance", notes: "Received clean title search report. Escrow opened with Bank of Baroda." },
      { date: "2026-06-01", agent: "Legal Team", action: "Draft Sale Deed", notes: "Sale deed approved by both parties. Scheduled registration: July 2, 2026." }
    ],
    documents: [
      { id: "doc-kn-505-1", name: "Sale_Agreement_Draft_Logistics.pdf", type: "Agreement", date: "2026-05-28", size: "4.7 MB" },
      { id: "doc-kn-505-2", name: "Title_Report_Vidarbha.pdf", type: "Title Report", date: "2026-04-10", size: "3.5 MB" }
    ]
  },
  {
    id: "KN-FOR-606",
    name: "Reserved Forest Buffer East",
    region: "Gadchiroli Forest Boundary",
    acreage: 320,
    status: "Rejected",
    value: 0, // Protected Land
    suitabilityScore: 40,
    zoning: "Reserved Forest Buffer",
    mineralRights: "Prohibited",
    waterRights: "Prohibited",
    infrastructure: ["None (Dense Tree Cover)"],
    soilType: "Clayey Humus forest soil",
    center: [19.750, 79.830],
    coordinates: [
      [19.753, 79.827],
      [19.753, 79.833],
      [19.747, 79.833],
      [19.747, 79.827]
    ],
    owner: {
      name: "Maharashtra State Forest Department",
      type: "Government Authority",
      phone: "+91 7132-222154",
      email: "ccf.gadchiroli@mahaforest.gov.in",
      address: "Forest Office Compound, Gadchiroli Forest Division, Gadchiroli, MH 442605",
      representative: "Shri S. V. Dongre (Deputy Conservator of Forests)"
    },
    negotiationHistory: [
      { date: "2026-02-10", agent: "Rajiv Mehta", action: "Forest Buffer Query", notes: "Queried boundaries. Forest officer confirmed land falls under Forest Conservation Act restrictions. Zero construction permitted. Plot flagged as restricted buffer zone." }
    ],
    documents: [
      { id: "doc-kn-606-1", name: "Forest_Act_Exemption_Denial.pdf", type: "Forest Order", date: "2026-02-12", size: "2.8 MB" }
    ]
  },
  {
    id: "KN-IND-102",
    name: "MIDC Heavy Metal Expansion Plot",
    region: "Konsari DRI Plant Zone",
    acreage: 180,
    status: "Acquired",
    value: 36000000, // ₹3.60 Crore
    suitabilityScore: 95,
    zoning: "Industrial (MIDC Zone)",
    mineralRights: "Fully Secured",
    waterRights: "Granted",
    infrastructure: ["Power Feeder Line", "Logistics Bypass Spur", "Wainganga Pipe connection"],
    soilType: "Sandy Gravel",
    center: [19.776, 79.815],
    coordinates: [
      [19.779, 79.812],
      [19.779, 79.818],
      [19.773, 79.818],
      [19.773, 79.812]
    ],
    owner: {
      name: "Maharashtra Industrial Development Corp",
      type: "State Authority",
      phone: "+91 22-26870054",
      email: "ro.chandrapur@midcindia.org",
      address: "MIDC Regional Office, Udyog Bhawan, Chandrapur, MH 442401",
      representative: "Shri S. K. Pathak (Regional Officer)"
    },
    negotiationHistory: [
      { date: "2025-07-15", agent: "Rajiv Mehta", action: "Plot Request", notes: "Requested heavy expansion plot adjacent to core site." },
      { date: "2025-12-20", agent: "Legal Team", action: "MIDC Lease Execution", notes: "Lease registered at Chamorshi Sub-Registrar. Land cleared." }
    ],
    documents: [
      { id: "doc-kn-102-1", name: "MIDC_Lease_Deed_KN-IND-102.pdf", type: "MIDC Allotment", date: "2025-12-22", size: "4.5 MB" }
    ]
  },
  {
    id: "KN-AGR-203",
    name: "Deshmukh Sugarcane Farm",
    region: "Konsari Village Outskirts",
    acreage: 110,
    status: "Available",
    value: 15500000, // ₹1.55 Crore
    suitabilityScore: 78,
    zoning: "General Agriculture",
    mineralRights: "None",
    waterRights: "Canal Lift Irrigation",
    infrastructure: ["Unimproved dirt track"],
    soilType: "Silty Clay Loam",
    center: [19.762, 79.828],
    coordinates: [
      [19.765, 79.825],
      [19.765, 79.831],
      [19.759, 79.831],
      [19.759, 79.825]
    ],
    owner: {
      name: "Priya Sudhakar Kulkarni",
      type: "Individual Owner",
      phone: "+91 91583 22911",
      email: "priya.kulkarni@gmail.com",
      address: "Pande Layout, Khamla, Nagpur 440025",
      representative: "Priya Kulkarni (Owner)"
    },
    negotiationHistory: [
      { date: "2026-05-18", agent: "Amit Sharma", action: "Land Identification", notes: "Identified tract on local revenue maps. Owner lives in Nagpur. Prepared proposal for lease." }
    ],
    documents: [
      { id: "doc-kn-203-1", name: "Satbara_7-12_Kulkarni_Farm.pdf", type: "7/12 Extract", date: "2026-05-10", size: "1.4 MB" }
    ]
  },
  {
    id: "KN-RIV-304",
    name: "Wainganga Basin East",
    region: "Wainganga River Corridor",
    acreage: 65,
    status: "Negotiation",
    value: 8200000, // ₹82 Lakhs
    suitabilityScore: 80,
    zoning: "General Agriculture (River Basin)",
    mineralRights: "None",
    waterRights: "Pending Lift Approvals",
    infrastructure: ["Gravel Track", "River Frontage"],
    soilType: "Sandy Alluvial Soil",
    center: [19.752, 79.793],
    coordinates: [
      [19.755, 79.790],
      [19.755, 79.796],
      [19.749, 79.796],
      [19.749, 79.790]
    ],
    owner: {
      name: "Devendra Tukaram Patil",
      type: "Individual Farmer",
      phone: "+91 99754 12245",
      email: "devendra.patil.ashti@gmail.com",
      address: "Ashti Bypass Road, Chamorshi Taluka, Gadchiroli 442603",
      representative: "Devendra Patil (Owner)"
    },
    negotiationHistory: [
      { date: "2026-04-15", agent: "Rajiv Mehta", action: "Site Discussion", notes: "Offered ₹80 Lakhs. Farmer requested minor adjustment to purchase timeline." }
    ],
    documents: [
      { id: "doc-kn-304-1", name: "Satbara_7-12_Patil_Riverfront.pdf", type: "7/12 Extract", date: "2026-04-18", size: "1.7 MB" }
    ]
  },
  {
    id: "KN-HWY-506",
    name: "Chamorshi Junction Warehouse Site",
    region: "Chamorshi Highway Sector",
    acreage: 72,
    status: "Due Diligence",
    value: 14000000, // ₹1.40 Crore
    suitabilityScore: 89,
    zoning: "Industrial / Commercial Use",
    mineralRights: "None",
    waterRights: "Granted",
    infrastructure: ["NH-353C Frontage", "Broadband Cable Line"],
    soilType: "Sandy Gravel",
    center: [19.780, 79.802],
    coordinates: [
      [19.783, 79.799],
      [19.783, 79.805],
      [19.777, 79.805],
      [19.777, 79.799]
    ],
    owner: {
      name: "Gadchiroli Infrastructure Developers LLC",
      type: "Corporate",
      phone: "+91 7132-224590",
      email: "projects@gdevs.co.in",
      address: "Armori Rd, Gadchiroli, MH 442605",
      representative: "Shri Ramesh Kadam (Manager)"
    },
    negotiationHistory: [
      { date: "2026-04-20", agent: "Amit Sharma", action: "Draft Agreement", notes: "Negotiating standard lease terms for storage yard. Awaiting legal title check." }
    ],
    documents: [
      { id: "doc-kn-506-1", name: "Title_Search_Chamorshi_Junction.pdf", type: "Title Report", date: "2026-04-22", size: "3.2 MB" }
    ]
  },
  {
    id: "KN-BYP-701",
    name: "Ashti Road Bypass Plot A",
    region: "Ashti Bypass Area",
    acreage: 140,
    status: "Available",
    value: 19500000, // ₹1.95 Crore
    suitabilityScore: 82,
    zoning: "General Agriculture",
    mineralRights: "None",
    waterRights: "Well Connection",
    infrastructure: ["Ashti Road Access", "Power Line Adjacent"],
    soilType: "Sandy Soil with Silt",
    center: [19.735, 79.802],
    coordinates: [
      [19.738, 79.799],
      [19.738, 79.805],
      [19.732, 79.805],
      [19.732, 79.799]
    ],
    owner: {
      name: "Vitthal Bapu Gawande",
      type: "Individual Farmer",
      phone: "+91 98233 44556",
      email: "vitthal.gawande.gp@gmail.com",
      address: "Gram Panchayat Ward 1, Konsari Village, Gadchiroli 442603",
      representative: "Vitthal Gawande (Owner)"
    },
    negotiationHistory: [
      { date: "2026-05-10", agent: "Amit Sharma", action: "First Contact", notes: "Discovered plot. Initial discussions regarding acquisition feasibility." }
    ],
    documents: [
      { id: "doc-kn-701-1", name: "Satbara_7-12_Gawande_Plot.pdf", type: "7/12 Extract", date: "2026-05-12", size: "1.1 MB" }
    ]
  },
  {
    id: "KN-BYP-702",
    name: "Ashti Rail Line Extension",
    region: "Ashti Bypass Area",
    acreage: 95,
    status: "Negotiation",
    value: 13800000, // ₹1.38 Crore
    suitabilityScore: 90,
    zoning: "Industrial Use Potential",
    mineralRights: "Fully Secured",
    waterRights: "Granted",
    infrastructure: ["Proposed Railway Corridor Line", "Ashti Road Frontage"],
    soilType: "Gravelly Sandy Soil",
    center: [19.728, 79.822],
    coordinates: [
      [19.731, 79.819],
      [19.731, 79.825],
      [19.725, 79.825],
      [19.725, 79.819]
    ],
    owner: {
      name: "Sanjay Deshmukh (Ashti Trust)",
      type: "Individual Owner",
      phone: "+91 98902 44321",
      email: "sanjay.desh.chamorshi@rediffmail.com",
      address: "Ashti Road, Chamorshi Taluka, Gadchiroli 442603",
      representative: "Sanjay Deshmukh (Trustee)"
    },
    negotiationHistory: [
      { date: "2026-03-20", agent: "Rajiv Mehta", action: "Negotiation Meeting", notes: "Negotiated lease contract for railway siding construction. Offered ₹1.38 Crore package. Owner board approved in principle." }
    ],
    documents: [
      { id: "doc-kn-702-1", name: "Satbara_7-12_Ashti_Rail.pdf", type: "7/12 Extract", date: "2026-03-22", size: "1.8 MB" }
    ]
  },
  {
    id: "KN-IND-103",
    name: "MIDC Logistics Hub West",
    region: "Konsari DRI Plant Zone",
    acreage: 160,
    status: "Acquired",
    value: 32000000, // ₹3.20 Crore
    suitabilityScore: 91,
    zoning: "Industrial (MIDC Zone)",
    mineralRights: "Fully Secured",
    waterRights: "Granted",
    infrastructure: ["NH-353C Logistics Road", "MIDC Utilities Duct"],
    soilType: "Sandy Gravel",
    center: [19.768, 79.801],
    coordinates: [
      [19.771, 79.798],
      [19.771, 79.804],
      [19.765, 79.804],
      [19.765, 79.798]
    ],
    owner: {
      name: "Maharashtra Industrial Development Corp",
      type: "State Authority",
      phone: "+91 22-26870054",
      email: "ro.chandrapur@midcindia.org",
      address: "MIDC Regional Office, Udyog Bhawan, Chandrapur, MH 442401",
      representative: "Shri S. K. Pathak (Regional Officer)"
    },
    negotiationHistory: [
      { date: "2025-09-10", agent: "Rajiv Mehta", action: "Allocation Request", notes: "Submitted application for logistics transit node." },
      { date: "2026-01-15", agent: "Legal Team", action: "Lease Registered", notes: "Finalized 95-year lease deed registration. Plot handed over." }
    ],
    documents: [
      { id: "doc-kn-103-1", name: "MIDC_Lease_KN-IND-103.pdf", type: "MIDC Allotment", date: "2026-01-18", size: "3.7 MB" }
    ]
  },
  {
    id: "KN-FOR-607",
    name: "Gadchiroli Forest Boundary Plot",
    region: "Gadchiroli Forest Boundary",
    acreage: 115,
    status: "Rejected",
    value: 0, // Protected Land
    suitabilityScore: 50,
    zoning: "Reserved Forest Buffer",
    mineralRights: "Prohibited",
    waterRights: "Prohibited",
    infrastructure: ["None"],
    soilType: "Clayey Humus",
    center: [19.740, 79.828],
    coordinates: [
      [19.743, 79.825],
      [19.743, 79.831],
      [19.737, 79.831],
      [19.737, 79.825]
    ],
    owner: {
      name: "Maharashtra State Forest Department",
      type: "Government Authority",
      phone: "+91 7132-222154",
      email: "ccf.gadchiroli@mahaforest.gov.in",
      address: "Forest Office Compound, Gadchiroli Forest Division, Gadchiroli, MH 442605",
      representative: "Shri S. V. Dongre (Deputy DCF)"
    },
    negotiationHistory: [
      { date: "2026-03-25", agent: "Rajiv Mehta", action: "Zoning Check", notes: "Flagged by forestry clearance check. Construction prohibited under Forest Act regulations." }
    ],
    documents: [
      { id: "doc-kn-607-1", name: "Forest_Clearance_Hold_Order.pdf", type: "Forest Order", date: "2026-03-28", size: "1.9 MB" }
    ]
  },
  {
    id: "KN-VIL-405",
    name: "Konsari Village North Buffer",
    region: "Konsari Village Outskirts",
    acreage: 70,
    status: "Available",
    value: 10500000, // ₹1.05 Crore
    suitabilityScore: 72,
    zoning: "General Agriculture",
    mineralRights: "None",
    waterRights: "Well Water Connection",
    infrastructure: ["Unimproved Dirt Road"],
    soilType: "Sandy Clay Soil",
    center: [19.755, 79.815],
    coordinates: [
      [19.758, 79.812],
      [19.758, 79.818],
      [19.752, 79.818],
      [19.752, 79.812]
    ],
    owner: {
      name: "Sanjay Deshmukh (Ashti Trust)",
      type: "Individual Owner",
      phone: "+91 98902 44321",
      email: "sanjay.desh.chamorshi@rediffmail.com",
      address: "Ashti Road, Chamorshi Taluka, Gadchiroli 442603",
      representative: "Sanjay Deshmukh (Trustee)"
    },
    negotiationHistory: [
      { date: "2026-05-22", agent: "Amit Sharma", action: "Site Delineation", notes: "Identified plot. Suitable for general warehousing or staff township layout." }
    ],
    documents: [
      { id: "doc-kn-405-1", name: "Satbara_7-12_North_Buffer.pdf", type: "7/12 Extract", date: "2026-05-25", size: "1.2 MB" }
    ]
  }
];

// Mock System Activity Log (for Dashboard & Admin Panel)
const activityLog = [
  { timestamp: "2026-06-18 17:40", user: "Rajiv Mehta", action: "Submitted Revised Offer for Patwardhan Agricultural Tract (KN-AGR-202)" },
  { timestamp: "2026-06-18 15:15", user: "Amit Sharma", action: "Conducted Soil Core drills for MIDC Expansion (KN-IND-102)" },
  { timestamp: "2026-06-17 11:20", user: "Thomas Finch, Esq.", action: "Uploaded registered Satbara extract for MIDC core site (KN-IND-101)" },
  { timestamp: "2026-06-17 09:45", user: "Legal Counsel", action: "Cleared title report on Chamorshi Logistics Site (KN-HWY-505)" },
  { timestamp: "2026-06-16 14:02", user: "Rajiv Mehta", action: "Flagged Forest Buffer East (KN-FOR-606) as Rejected under Forest Conservation Act" },
  { timestamp: "2026-06-15 12:30", user: "Amit Sharma", action: "Linked MPCB environmental establishment certificate to database" }
];

// Export to window for access by other scripts
window.alaskaParcels = alaskaParcels;
window.activityLog = activityLog;
