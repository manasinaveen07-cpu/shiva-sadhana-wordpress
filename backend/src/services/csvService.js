export function formatSubmissionsCsv(items = []) {
  const headers = [
    'Reference',
    'Type',
    'Full Name',
    'Phone',
    'Email',
    'Status',
    'Calculated Total (INR)',
    'Submitted At',
    'Details JSON',
  ];

  const rows = items.map((row) => [
    row.reference_code,
    row.submission_type,
    row.full_name,
    row.phone,
    row.email,
    row.status,
    row.calculated_total,
    row.created_at,
    typeof row.payload === 'string' ? row.payload : JSON.stringify(row.payload),
  ]);

  return [headers, ...rows]
    .map((cols) => cols.map(escapeCsvCell).join(','))
    .join('\r\n');
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}
