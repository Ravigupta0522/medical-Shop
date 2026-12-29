export function formatPrice(amount, currencySymbol = '₹') {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return null;
  }
  return `${currencySymbol}${amount.toFixed(2)}`;
}
