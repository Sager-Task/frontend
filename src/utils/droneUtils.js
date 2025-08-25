export function isDroneGreen(status) {
  return typeof status === "string" && status.startsWith("active");
}