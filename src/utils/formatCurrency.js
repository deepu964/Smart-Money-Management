const inrFormatter = new Intl.NumberFormat('en-IN');

export function formatNumber(amount) {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) return '0';
  return inrFormatter.format(Math.round(numeric));
}

export function formatINR(amount) {
  return `₹${formatNumber(amount)}`;
}
