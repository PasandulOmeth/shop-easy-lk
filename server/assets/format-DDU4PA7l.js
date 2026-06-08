function formatLKR(value) {
  const n = typeof value === "string" ? parseFloat(value) : value;
  if (Number.isNaN(n)) return "Rs. 0";
  return "Rs. " + n.toLocaleString("en-LK", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}
function effectivePrice(price, discount) {
  const p = typeof price === "string" ? parseFloat(price) : price;
  if (discount == null) return p;
  const d = typeof discount === "string" ? parseFloat(discount) : discount;
  return d > 0 && d < p ? d : p;
}
export {
  effectivePrice as e,
  formatLKR as f
};
