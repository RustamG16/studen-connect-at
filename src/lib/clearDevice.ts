/** Delete account: the bonus-checker answers and every other c4s.* key leave this device. */
export function clearDeviceData() {
  for (const name of ["localStorage", "sessionStorage"] as const) {
    try {
      const storage = window[name];
      /* Through length and key(): the in-memory stand-in (storageGuard) has no enumerable keys. */
      Array.from({ length: storage.length }, (_, i) => storage.key(i) ?? "")
        .filter((key) => key.startsWith("c4s."))
        .forEach((key) => storage.removeItem(key));
    } catch {
      // Blocked storage holds nothing that outlives the page.
    }
  }
}
