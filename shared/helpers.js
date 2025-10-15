export function parseArgs(argv) {
  const [, , method, resourceRaw, ...args] = argv;
  const [resource, id] = (resourceRaw || "").split("/");
  return { method: method?.toUpperCase(), resource, id, args };
}

export function isValidId(id) {
  const n = Number(id);
  return Number.isInteger(n) && n > 0;
}

export function logError(message) {
  console.log(`\n❌ Error: ${message}`);
}

export function logInfo(message, ...params) {
  console.log(`\nℹ️ Info: ${message}`, ...params);
}
