const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Display string, e.g. "Tue 16 Dec, 7.05am"
export function fmtDateTime(d = new Date()) {
  let h = d.getHours();
  const ap = h < 12 ? "am" : "pm";
  h = h % 12 || 12;
  const mm = d.getMinutes().toString().padStart(2, "0");
  return `${WD[d.getDay()]} ${d.getDate()} ${MO[d.getMonth()]}, ${h}.${mm}${ap}`;
}

// Local "YYYY-MM-DDTHH:mm" value for <input type="datetime-local">.
export function toInputValue(d = new Date()) {
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
}
