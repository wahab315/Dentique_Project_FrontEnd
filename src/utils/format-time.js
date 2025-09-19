export default function formatTime(date) {
  if (!(date instanceof Date)) {
    throw new TypeError("Expected a Date object");
  }

  const options = { hour: "2-digit", minute: "2-digit", hour12: true };
  return date.toLocaleTimeString("en-US", options);
}
