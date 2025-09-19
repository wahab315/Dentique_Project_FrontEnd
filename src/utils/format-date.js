export default function formatDate(date) {
  if (!(date instanceof Date)) {
    throw new TypeError("Expected a Date object");
  }

  const options = { day: "2-digit", month: "long", year: "numeric" };
  return date.toLocaleDateString("en-US", options);
}
