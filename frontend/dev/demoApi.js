const folders = [
  {
    id: 'folder-2026',
    name: '2026 Invoices',
    description: 'Supplier invoices received in 2026.',
    color: '#6366f1',
    documentCount: 3,
    createdAt: '2026-01-08T10:00:00Z',
  },
  {
    id: 'folder-review',
    name: 'Needs Review',
    description: 'Documents that need a quick human check.',
    color: '#f59e0b',
    documentCount: 1,
    createdAt: '2026-03-12T10:00:00Z',
  },
]

const documents = [
  {
    id: 'doc-1001',
    fileName: 'northstar-office-supplies.pdf',
    fileType: 'PDF',
    status: 'COMPLETED',
    confidenceScore: 0.98,
    uploadedBy: { fullName: 'Alex Morgan' },
    fileSizeBytes: 842_100,
    createdAt: '2026-12-18T14:35:00Z',
    folderId: 'folder-2026',
  },
  {
    id: 'doc-1002',
    fileName: 'harbor-cafe-receipt.jpg',
    fileType: 'IMAGE',
    status: 'NEEDS_REVIEW',
    confidenceScore: 0.58,
    uploadedBy: { fullName: 'Alex Morgan' },
    fileSizeBytes: 1_420_000,
    createdAt: '2026-12-17T09:20:00Z',
    folderId: 'folder-review',
  },
  {
    id: 'doc-1003',
    fileName: 'apex-cloud-services.pdf',
    fileType: 'PDF',
    status: 'COMPLETED',
    confidenceScore: 0.94,
    uploadedBy: { fullName: 'Jamie Lee' },
    fileSizeBytes: 615_300,
    createdAt: '2026-12-15T11:10:00Z',
    folderId: 'folder-2026',
  },
  {
    id: 'doc-1004',
    fileName: 'greenway-logistics-invoice.pdf',
    fileType: 'PDF',
    status: 'COMPLETED',
    confidenceScore: 0.91,
    uploadedBy: { fullName: 'Alex Morgan' },
    fileSizeBytes: 932_800,
    createdAt: '2026-12-12T16:45:00Z',
    folderId: 'folder-2026',
  },
]

const invoices = [
  {
    id: 'invoice-1001',
    documentId: 'doc-1001',
    invoiceNumber: 'NS-2026-1842',
    vendorName: 'Northstar Office Supplies',
    invoiceDate: '2026-12-18',
    dueDate: '2027-01-17',
    subtotal: 24000,
    taxAmount: 4320,
    discountAmount: 0,
    totalAmount: 28320,
    currency: 'INR',
    isAudited: true,
    hasValidationErrors: false,
    validationIssues: '[]',
    isDuplicate: false,
    duplicateReason: null,
    duplicateOfId: null,
    lineItems: [
      { id: 'line-1', description: 'A4 copy paper, 80 GSM', quantity: 20, unitPrice: 650, taxRate: 18, totalPrice: 13000 },
      { id: 'line-2', description: 'Ergonomic desk chair', quantity: 2, unitPrice: 5500, taxRate: 18, totalPrice: 11000 },
    ],
  },
  {
    id: 'invoice-1002',
    documentId: 'doc-1002',
    invoiceNumber: 'HC-7781',
    vendorName: 'Harbor Cafe',
    invoiceDate: '2026-12-17',
    dueDate: null,
    subtotal: 1850,
    taxAmount: 333,
    discountAmount: 0,
    totalAmount: 2183,
    currency: 'INR',
    isAudited: false,
    hasValidationErrors: true,
    validationIssues: '["Line-item tax total needs verification"]',
    isDuplicate: false,
    duplicateReason: null,
    duplicateOfId: null,
    lineItems: [
      { id: 'line-3', description: 'Team lunch', quantity: 5, unitPrice: 370, taxRate: 18, totalPrice: 1850 },
    ],
  },
  {
    id: 'invoice-1003',
    documentId: 'doc-1003',
    invoiceNumber: 'APX-44109',
    vendorName: 'Apex Cloud Services',
    invoiceDate: '2026-12-15',
    dueDate: '2027-01-14',
    subtotal: 12000,
    taxAmount: 2160,
    discountAmount: 500,
    totalAmount: 13660,
    currency: 'INR',
    isAudited: true,
    hasValidationErrors: false,
    validationIssues: '[]',
    isDuplicate: false,
    duplicateReason: null,
    duplicateOfId: null,
    lineItems: [
      { id: 'line-4', description: 'Cloud hosting plan', quantity: 1, unitPrice: 12000, taxRate: 18, totalPrice: 12000 },
    ],
  },
  {
    id: 'invoice-1004',
    documentId: 'doc-1004',
    invoiceNumber: 'GW-2026-0328',
    vendorName: 'Greenway Logistics',
    invoiceDate: '2026-12-12',
    dueDate: '2027-01-11',
    subtotal: 8750,
    taxAmount: 1575,
    discountAmount: 0,
    totalAmount: 10325,
    currency: 'INR',
    isAudited: true,
    hasValidationErrors: false,
    validationIssues: '[]',
    isDuplicate: false,
    duplicateReason: null,
    duplicateOfId: null,
    lineItems: [
      { id: 'line-5', description: 'Regional delivery service', quantity: 1, unitPrice: 8750, taxRate: 18, totalPrice: 8750 },
    ],
  },
]

const auditLogs = [
  { id: 'audit-1', userFullName: 'Alex Morgan', documentFileName: 'northstar-office-supplies.pdf', entityType: 'DOCUMENT', fieldName: 'status', oldValue: 'PROCESSING', newValue: 'COMPLETED', action: 'PROCESS_COMPLETE', createdAt: '2026-12-18T14:36:12Z' },
  { id: 'audit-2', userFullName: 'Alex Morgan', documentFileName: 'northstar-office-supplies.pdf', entityType: 'INVOICE', fieldName: 'vendorName', oldValue: 'Northstar Supplies', newValue: 'Northstar Office Supplies', action: 'EDIT', createdAt: '2026-12-18T15:02:00Z' },
  { id: 'audit-3', userFullName: 'Jamie Lee', documentFileName: 'apex-cloud-services.pdf', entityType: 'INVOICE', fieldName: 'status', oldValue: 'NEEDS_REVIEW', newValue: 'APPROVED', action: 'APPROVE', createdAt: '2026-12-16T08:14:00Z' },
  { id: 'audit-4', userFullName: 'Alex Morgan', documentFileName: 'harbor-cafe-receipt.jpg', entityType: 'DOCUMENT', fieldName: 'status', oldValue: 'PROCESSING', newValue: 'NEEDS_REVIEW', action: 'PROCESS_COMPLETE', createdAt: '2026-12-17T09:21:30Z' },
]

const integrations = [
  {
    id: 'integration-demo',
    label: 'Finance reporting database',
    dbType: 'postgresql',
    host: 'localhost',
    port: 5432,
    databaseName: 'finance_reporting',
    targetTable: 'scanly_invoices',
    tier: 'AUTO_CREATE',
    useSsl: false,
    createdAt: '2026-11-02T10:00:00Z',
  },
]

function json(res, body, status = 200) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(body))
}

function text(res, body, contentType = 'text/plain; charset=utf-8', status = 200) {
  res.statusCode = status
  res.setHeader('Content-Type', contentType)
  res.end(body)
}

function csvResponse(res, rows) {
  const headers = ['Invoice Number', 'Vendor', 'Date', 'Total', 'Currency']
  const lines = rows.map((invoice) => [
    invoice.invoiceNumber,
    invoice.vendorName,
    invoice.invoiceDate,
    invoice.totalAmount,
    invoice.currency,
  ].map((value) => `"${String(value ?? '').replaceAll('"', '""')}"`).join(','))
  text(res, [headers.join(','), ...lines].join('\n'), 'text/csv; charset=utf-8')
}

function filterInvoices(searchParams) {
  let result = [...invoices]
  const query = searchParams.get('q')?.toLowerCase()
  if (query) {
    result = result.filter((invoice) =>
      `${invoice.invoiceNumber} ${invoice.vendorName}`.toLowerCase().includes(query)
    )
  }
  const audited = searchParams.get('audited')
  if (audited !== null) result = result.filter((invoice) => invoice.isAudited === (audited === 'true'))
  const minimum = Number(searchParams.get('amountMin'))
  if (searchParams.has('amountMin')) result = result.filter((invoice) => invoice.totalAmount >= minimum)
  const maximum = Number(searchParams.get('amountMax'))
  if (searchParams.has('amountMax')) result = result.filter((invoice) => invoice.totalAmount <= maximum)
  const dateFrom = searchParams.get('dateFrom')
  if (dateFrom) result = result.filter((invoice) => invoice.invoiceDate >= dateFrom)
  const dateTo = searchParams.get('dateTo')
  if (dateTo) result = result.filter((invoice) => invoice.invoiceDate <= dateTo)

  const [sortField, sortDirection = 'desc'] = (searchParams.get('sort') || 'invoiceDate,desc').split(',')
  if (['invoiceDate', 'totalAmount', 'vendorName'].includes(sortField)) {
    result.sort((left, right) => {
      const comparison = String(left[sortField]).localeCompare(String(right[sortField]), undefined, {
        numeric: sortField === 'totalAmount',
      })
      return sortDirection === 'asc' ? comparison : -comparison
    })
  }
  return result
}

function handleDemoRequest(req, res, next) {
  const requestUrl = new URL(req.url || '/', 'http://localhost')
  if (!requestUrl.pathname.startsWith('/api/v1/')) return next()

  const { pathname, searchParams } = requestUrl
  const method = req.method || 'GET'

  if (pathname === '/api/v1/dashboard/stats' && method === 'GET') {
    return json(res, {
      totalDocuments: documents.length,
      pending: 0,
      processing: 0,
      completed: 3,
      failed: 0,
      needsReview: 1,
      recentDocuments: [...documents].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4),
    })
  }

  if (pathname === '/api/v1/documents' && method === 'GET') {
    const folderId = searchParams.get('folderId')
    return json(res, folderId ? documents.filter((doc) => doc.folderId === folderId) : documents)
  }

  if (pathname === '/api/v1/documents/upload' || pathname === '/api/v1/documents/upload-folder') {
    return json(res, { message: 'Demo upload received', totalFiles: 1, jobs: [{ jobId: 'demo-upload', fileName: 'demo-invoice.pdf', status: 'COMPLETED' }] })
  }

  const documentDetailMatch = pathname.match(/^\/api\/v1\/documents\/([^/]+)\/detail$/)
  if (documentDetailMatch && method === 'GET') {
    const document = documents.find((item) => item.id === documentDetailMatch[1])
    if (!document) return json(res, { message: 'Document not found' }, 404)
    const invoice = invoices.find((item) => item.documentId === document.id)
    return json(res, { document, invoice: invoice || {}, auditLogs: auditLogs.filter((log) => log.documentFileName === document.fileName) })
  }

  const documentFileMatch = pathname.match(/^\/api\/v1\/documents\/([^/]+)\/file$/)
  if (documentFileMatch && method === 'GET') {
    const document = documents.find((item) => item.id === documentFileMatch[1])
    if (!document) return json(res, { message: 'Document not found' }, 404)
    const preview = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1160" viewBox="0 0 900 1160"><rect width="900" height="1160" fill="#fff"/><rect x="60" y="60" width="780" height="1040" rx="18" fill="#fbfcfe" stroke="#dbe3ee" stroke-width="3"/><text x="100" y="145" font-family="Arial,sans-serif" font-size="24" fill="#0f766e">SCANLY DEMO DOCUMENT</text><text x="100" y="220" font-family="Arial,sans-serif" font-size="32" font-weight="700" fill="#172033">${document.fileName}</text><text x="100" y="285" font-family="Arial,sans-serif" font-size="20" fill="#526176">Illustrative preview - sample data only</text><path d="M100 340H800M100 410H800M100 480H800M100 550H800M100 620H800M100 690H800" stroke="#dbe3ee" stroke-width="3"/><text x="100" y="390" font-family="Arial,sans-serif" font-size="19" fill="#334155">Vendor: ${invoices.find((item) => item.documentId === document.id)?.vendorName || 'Sample Vendor'}</text><text x="100" y="460" font-family="Arial,sans-serif" font-size="19" fill="#334155">Invoice: ${invoices.find((item) => item.documentId === document.id)?.invoiceNumber || 'DEMO-0001'}</text><text x="100" y="530" font-family="Arial,sans-serif" font-size="19" fill="#334155">Date: ${invoices.find((item) => item.documentId === document.id)?.invoiceDate || '2026-12-23'}</text><rect x="100" y="760" width="700" height="180" rx="12" fill="#eff6ff"/><text x="130" y="815" font-family="Arial,sans-serif" font-size="20" fill="#1d4ed8">Sample invoice preview</text><text x="130" y="860" font-family="Arial,sans-serif" font-size="16" fill="#526176">This image is generated for local UI screenshots.</text></svg>`
    return text(res, preview, 'image/svg+xml; charset=utf-8')
  }

  const documentActionMatch = pathname.match(/^\/api\/v1\/documents\/([^/]+)(?:\/(invoice|approve|reprocess))?$/)
  if (documentActionMatch && method !== 'GET') {
    if (method === 'DELETE') return text(res, '', 'text/plain; charset=utf-8', 204)
    const relatedInvoice = invoices.find((item) => item.documentId === documentActionMatch[1])
    return json(res, relatedInvoice || { message: 'Demo action completed' })
  }

  if (pathname === '/api/v1/folders' && method === 'GET') return json(res, folders)
  if (pathname === '/api/v1/folders' && method === 'POST') {
    return json(res, { id: 'folder-new', name: 'New demo folder', description: '', color: '#6366f1', documentCount: 0, createdAt: new Date().toISOString() })
  }
  if (/^\/api\/v1\/folders\/[^/]+$/.test(pathname) && method === 'DELETE') return text(res, '', 'text/plain; charset=utf-8', 204)
  if (/^\/api\/v1\/folders\/[^/]+$/.test(pathname) && method === 'PUT') {
    const id = pathname.split('/').pop()
    return json(res, { ...folders.find((folder) => folder.id === id), name: 'Updated demo folder' })
  }
  if (/^\/api\/v1\/folders\/[^/]+\/documents\/[^/]+$/.test(pathname)) return text(res, '', 'text/plain; charset=utf-8', 204)

  if (pathname === '/api/v1/invoices' && method === 'GET') {
    const rows = filterInvoices(searchParams)
    return json(res, { invoices: rows, totalElements: rows.length, totalPages: 1, currentPage: 0 })
  }
  if (pathname === '/api/v1/invoices/export' && method === 'GET') {
    return searchParams.get('format') === 'csv' ? csvResponse(res, invoices) : json(res, invoices)
  }
  if (pathname === '/api/v1/invoices/export/batch' && method === 'POST') {
    return searchParams.get('format') === 'csv' ? csvResponse(res, invoices) : json(res, invoices)
  }

  const invoiceMatch = pathname.match(/^\/api\/v1\/invoices\/([^/]+)(?:\/(export|validate|detect-duplicates))?$/)
  if (invoiceMatch) {
    const invoice = invoices.find((item) => item.id === invoiceMatch[1])
    if (!invoice) return json(res, { message: 'Invoice not found' }, 404)
    if (invoiceMatch[2] === 'export') return searchParams.get('format') === 'csv' ? csvResponse(res, [invoice]) : json(res, invoice)
    return json(res, invoice)
  }

  if (pathname === '/api/v1/audit-logs' && method === 'GET') {
    const action = searchParams.get('action')
    const rows = action ? auditLogs.filter((log) => log.action === action) : auditLogs
    return json(res, { logs: rows, totalElements: rows.length, totalPages: 1, currentPage: 0 })
  }
  if (pathname === '/api/v1/audit-logs/export') {
    return searchParams.get('format') === 'csv' ? csvResponse(res, invoices) : json(res, auditLogs)
  }

  if (pathname === '/api/v1/integrations' && method === 'GET') return json(res, integrations)
  if (pathname === '/api/v1/integrations/test-connection' || /\/test$/.test(pathname)) {
    return json(res, { success: true, message: 'Demo connection successful', latencyMs: 42 })
  }
  if (/\/push$/.test(pathname)) {
    return json(res, { status: 'SUCCESS', totalAttempted: invoices.length, totalSucceeded: invoices.length, totalFailed: 0, failures: [] })
  }
  if (/\/logs$/.test(pathname)) {
    return json(res, [{ id: 'push-1', status: 'SUCCESS', totalSucceeded: 4, totalAttempted: 4, pushedAt: '2026-12-18T15:15:00Z' }])
  }
  if (/^\/api\/v1\/integrations\/[^/]+$/.test(pathname) && method === 'DELETE') return text(res, '', 'text/plain; charset=utf-8', 204)
  if (/^\/api\/v1\/integrations\/[^/]+$/.test(pathname) && method === 'PUT') return json(res, integrations[0])
  if (pathname === '/api/v1/integrations' && method === 'POST') return json(res, { ...integrations[0], id: 'integration-new', label: 'New demo integration' })

  if (pathname.startsWith('/api/v1/auth/')) {
    return json(res, { userId: 'demo-user', email: 'demo@scanly.local', fullName: 'Alex Morgan', role: 'ADMIN', token: 'demo-token', expiresAt: '2099-12-31T23:59:59Z' })
  }

  return json(res, { message: `No demo response configured for ${method} ${pathname}` }, 404)
}

export function demoApiPlugin() {
  return {
    name: 'scanly-local-demo-api',
    configureServer(server) {
      server.middlewares.use(handleDemoRequest)
    },
  }
}
