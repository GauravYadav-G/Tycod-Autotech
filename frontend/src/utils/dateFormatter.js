export const formatDate = (dateStr) => {
  if (!dateStr) return "";
  // If it's just a 4-digit year, return it as is
  if (/^\d{4}$/.test(dateStr)) {
    return dateStr;
  }
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) {
    return dateStr; // fallback to original string if not a valid date
  }
  // Format as "Jul 17, 2026" or similar
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
