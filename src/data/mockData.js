// All data below is FICTIONAL demonstration data. No real people, domains or accounts.
export const TARGET_TYPES = ['Username', 'Email', 'Domain', 'URL']
export const INVESTIGATION_TYPES = ['Username', 'Email', 'Domain', 'URL', 'Mixed']
export const EVIDENCE_TYPES = ['Username', 'Email', 'Domain', 'URL', 'Screenshot', 'Public profile']
export const STATUSES = ['Active', 'Completed', 'Archived']

export const seedInvestigations = [
  { id: 'INV-001', name: 'Operation Nightowl', description: 'Trace the owner of an anonymous forum account linked to coordinated impersonation posts.', type: 'Username', status: 'Active', createdAt: '2026-10-06T09:15:00Z' },
  { id: 'INV-002', name: 'Harbor Logistics Phishing Report', description: 'Investigate a lookalike domain used in a phishing campaign against a fictional shipping company.', type: 'Domain', status: 'Active', createdAt: '2026-10-21T13:40:00Z' },
  { id: 'INV-003', name: 'Fake Recruiter Profile', description: 'Verify a suspicious recruiter email and public profile that requested payment from applicants.', type: 'Email', status: 'Completed', createdAt: '2026-09-14T08:05:00Z' },
  { id: 'INV-004', name: 'Counterfeit Storefront Review', description: 'Map the infrastructure behind a fictional online store selling counterfeit electronics.', type: 'URL', status: 'Active', createdAt: '2026-11-18T11:20:00Z' },
  { id: 'INV-005', name: 'Legacy Leak Check 2025', description: 'Archived review of exposed credentials tied to a former contractor account.', type: 'Mixed', status: 'Archived', createdAt: '2026-06-02T15:00:00Z' },
]

export const seedTargets = [
  { id: 'TGT-001', investigationId: 'INV-001', type: 'Username', value: 'nightowl_x', addedAt: '2026-10-06T09:40:00Z', analyzed: true, findings: null },
  { id: 'TGT-002', investigationId: 'INV-001', type: 'Email', value: 'n.hale@mailbox.example', addedAt: '2026-10-07T10:10:00Z', analyzed: false, findings: null },
  { id: 'TGT-003', investigationId: 'INV-002', type: 'Domain', value: 'harbor-logistics-secure.example', addedAt: '2026-10-21T14:00:00Z', analyzed: true, findings: null },
  { id: 'TGT-004', investigationId: 'INV-002', type: 'URL', value: 'https://harbor-logistics-secure.example/login', addedAt: '2026-10-22T09:30:00Z', analyzed: false, findings: null },
  { id: 'TGT-005', investigationId: 'INV-003', type: 'Email', value: 'careers@talentbridge-hr.example', addedAt: '2026-09-14T08:30:00Z', analyzed: true, findings: null },
  { id: 'TGT-006', investigationId: 'INV-003', type: 'Username', value: 'talentbridge_recruiter', addedAt: '2026-09-15T12:00:00Z', analyzed: true, findings: null },
  { id: 'TGT-007', investigationId: 'INV-004', type: 'URL', value: 'https://volt-gadgets-outlet.example', addedAt: '2026-11-18T11:45:00Z', analyzed: true, findings: null },
  { id: 'TGT-008', investigationId: 'INV-004', type: 'Domain', value: 'volt-gadgets-outlet.example', addedAt: '2026-11-19T16:20:00Z', analyzed: false, findings: null },
]

export const seedEvidence = [
  { id: 'EV-001', investigationId: 'INV-001', title: 'Matching username on three platforms', type: 'Username', source: 'Simulated username lookup', collectedAt: '2026-10-06T10:05:00Z', confidence: 'High', notes: 'Handle nightowl_x appears on a forum, a code host and a microblog with identical avatar.' },
  { id: 'EV-002', investigationId: 'INV-001', title: 'Public microblog profile', type: 'Public profile', source: 'microblog.example', collectedAt: '2026-10-08T14:20:00Z', confidence: 'Medium', notes: 'Bio references the same city as the registrant of the linked domain.' },
  { id: 'EV-003', investigationId: 'INV-001', title: 'Forum post screenshot', type: 'Screenshot', source: 'Manual capture', collectedAt: '2026-10-09T09:00:00Z', confidence: 'Low', notes: 'Post wording resembles impersonation messages; attribution not confirmed.' },
  { id: 'EV-004', investigationId: 'INV-002', title: 'Lookalike domain registration', type: 'Domain', source: 'Simulated WHOIS record', collectedAt: '2026-10-21T14:30:00Z', confidence: 'High', notes: 'Domain registered 3 days before the first phishing email. Privacy service enabled.' },
  { id: 'EV-005', investigationId: 'INV-002', title: 'Credential harvesting page', type: 'URL', source: 'Simulated page analysis', collectedAt: '2026-10-22T10:15:00Z', confidence: 'High', notes: 'Login form posts to a third-party endpoint instead of the legitimate portal.' },
  { id: 'EV-006', investigationId: 'INV-003', title: 'Recruiter email without matching company', type: 'Email', source: 'Simulated email check', collectedAt: '2026-09-14T09:10:00Z', confidence: 'Medium', notes: 'Mail domain was created 11 days before the first job posting.' },
  { id: 'EV-007', investigationId: 'INV-003', title: 'Recruiter public profile', type: 'Public profile', source: 'professional-network.example', collectedAt: '2026-09-16T11:00:00Z', confidence: 'Low', notes: 'Profile photo appears generic; connections count is unusually low.' },
  { id: 'EV-008', investigationId: 'INV-004', title: 'Storefront landing page', type: 'Screenshot', source: 'Manual capture', collectedAt: '2026-11-18T12:10:00Z', confidence: 'Medium', notes: 'Product images reuse stock photos from other fictional shops.' },
  { id: 'EV-009', investigationId: 'INV-004', title: 'Storefront URL structure', type: 'URL', source: 'Simulated URL analysis', collectedAt: '2026-11-19T10:30:00Z', confidence: 'High', notes: 'Checkout path redirects through two unrelated domains.' },
  { id: 'EV-010', investigationId: 'INV-005', title: 'Contractor email in archived exposure list', type: 'Email', source: 'Simulated breach index', collectedAt: '2026-06-03T09:20:00Z', confidence: 'Medium', notes: 'Entry dated 2025. Credential status could not be verified.' },
]

export const seedActivities = [
  { id: 'ACT-001', investigationId: 'INV-005', type: 'created', description: 'Investigation "Legacy Leak Check 2025" created', at: '2026-06-02T15:00:00Z' },
  { id: 'ACT-002', investigationId: 'INV-003', type: 'created', description: 'Investigation "Fake Recruiter Profile" created', at: '2026-09-14T08:05:00Z' },
  { id: 'ACT-003', investigationId: 'INV-001', type: 'created', description: 'Investigation "Operation Nightowl" created', at: '2026-10-06T09:15:00Z' },
  { id: 'ACT-004', investigationId: 'INV-001', type: 'target', description: 'Target added: nightowl_x (Username)', at: '2026-10-06T09:40:00Z' },
  { id: 'ACT-005', investigationId: 'INV-001', type: 'analysis', description: 'Analysis completed for nightowl_x', at: '2026-10-06T10:00:00Z' },
  { id: 'ACT-006', investigationId: 'INV-001', type: 'evidence', description: 'Evidence added: Matching username on three platforms', at: '2026-10-06T10:05:00Z' },
  { id: 'ACT-007', investigationId: 'INV-002', type: 'created', description: 'Investigation "Harbor Logistics Phishing Report" created', at: '2026-10-21T13:40:00Z' },
  { id: 'ACT-008', investigationId: 'INV-002', type: 'evidence', description: 'Evidence added: Credential harvesting page', at: '2026-10-22T10:15:00Z' },
  { id: 'ACT-009', investigationId: 'INV-004', type: 'created', description: 'Investigation "Counterfeit Storefront Review" created', at: '2026-11-18T11:20:00Z' },
  { id: 'ACT-010', investigationId: 'INV-004', type: 'update', description: 'Evidence notes updated: Storefront URL structure', at: '2026-11-20T08:45:00Z' },
  { id: 'ACT-011', investigationId: 'INV-003', type: 'report', description: 'Report generated: Fake Recruiter Findings', at: '2026-09-30T16:00:00Z' },
  { id: 'ACT-012', investigationId: 'INV-002', type: 'report', description: 'Report generated: Phishing Infrastructure Summary', at: '2026-11-25T09:30:00Z' },
]

export const seedReports = [
  { id: 'RPT-001', investigationId: 'INV-003', title: 'Fake Recruiter Findings', createdAt: '2026-09-30T16:00:00Z', status: 'Final', conclusion: 'The recruiter identity shows several indicators of fraud: a newly created mail domain, a generic profile and requests for upfront payment. Applicants should be warned.' },
  { id: 'RPT-002', investigationId: 'INV-002', title: 'Phishing Infrastructure Summary', createdAt: '2026-11-25T09:30:00Z', status: 'Draft', conclusion: 'The lookalike domain and credential page are strongly linked. Takedown requests are recommended while analysis of the second URL continues.' },
  { id: 'RPT-003', investigationId: 'INV-001', title: 'Nightowl Initial Assessment', createdAt: '2026-10-12T12:00:00Z', status: 'Draft', conclusion: 'Username reuse supports a probable link across platforms. Confidence is limited until the email target is analyzed.' },
  { id: 'RPT-004', investigationId: 'INV-004', title: 'Storefront Risk Overview', createdAt: '2026-11-22T10:10:00Z', status: 'Final', conclusion: 'The storefront shows repeated stock imagery and an opaque checkout redirect chain, consistent with a counterfeit-goods operation.' },
  { id: 'RPT-005', investigationId: 'INV-005', title: 'Legacy Leak Closure Report', createdAt: '2026-06-20T14:00:00Z', status: 'Final', conclusion: 'No active exposure was identified. The case is archived pending any new indicators.' },
]

// Relationship graph (fictional). col/row are layout coordinates.
export const seedGraph = {
  nodes: [
    { id: 'n1', label: 'nightowl_x', type: 'Username', investigationId: 'INV-001', col: 0, row: 1, info: 'Primary handle seen on a forum, a code host and a microblog.' },
    { id: 'n2', label: 'n.hale@mailbox.example', type: 'Email', investigationId: 'INV-001', col: 1, row: 0, info: 'Contact address listed on the code host profile.' },
    { id: 'n3', label: 'microblog.example/@nightowl_x', type: 'Social profile', investigationId: 'INV-001', col: 1, row: 2, info: 'Public profile with matching avatar and bio.' },
    { id: 'n4', label: 'nightowl-labs.example', type: 'Domain', investigationId: 'INV-001', col: 2, row: 0, info: 'Personal domain registered with the same email address.' },
    { id: 'n5', label: 'nightowl-labs.example/blog', type: 'Website', investigationId: 'INV-001', col: 3, row: 0, info: 'Blog hosting posts that repeat the forum wording.' },
    { id: 'n6', label: 'harbor-logistics-secure.example', type: 'Domain', investigationId: 'INV-002', col: 0, row: 4, info: 'Lookalike domain registered shortly before the phishing campaign.' },
    { id: 'n7', label: '/login page', type: 'Website', investigationId: 'INV-002', col: 1, row: 4, info: 'Credential harvesting form.' },
    { id: 'n8', label: 'admin@harbor-logistics-secure.example', type: 'Email', investigationId: 'INV-002', col: 1, row: 5, info: 'Sender address used in phishing emails.' },
    { id: 'n9', label: 'collector.example/post', type: 'URL', investigationId: 'INV-002', col: 2, row: 4, info: 'Third-party endpoint receiving submitted credentials.' },
    { id: 'n10', label: 'talentbridge_recruiter', type: 'Username', investigationId: 'INV-003', col: 0, row: 7, info: 'Handle used on the fake recruiter profile.' },
    { id: 'n11', label: 'careers@talentbridge-hr.example', type: 'Email', investigationId: 'INV-003', col: 1, row: 7, info: 'Recruiter email with a newly created domain.' },
    { id: 'n12', label: 'professional-network.example/in/tb-recruiter', type: 'Social profile', investigationId: 'INV-003', col: 2, row: 7, info: 'Public profile with a generic photo.' },
  ],
  edges: [
    { id: 'e1', source: 'n1', target: 'n2', label: 'listed email' },
    { id: 'e2', source: 'n1', target: 'n3', label: 'same handle' },
    { id: 'e3', source: 'n2', target: 'n4', label: 'registrant contact' },
    { id: 'e4', source: 'n4', target: 'n5', label: 'hosts website' },
    { id: 'e5', source: 'n6', target: 'n7', label: 'serves page' },
    { id: 'e6', source: 'n6', target: 'n8', label: 'sends mail from' },
    { id: 'e7', source: 'n7', target: 'n9', label: 'posts data to' },
    { id: 'e8', source: 'n10', target: 'n11', label: 'uses email' },
    { id: 'e9', source: 'n10', target: 'n12', label: 'owns profile' },
    { id: 'e10', source: 'n3', target: 'n5', label: 'links to' },
  ],
}
