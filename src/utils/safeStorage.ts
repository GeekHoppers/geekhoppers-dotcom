/**
 * localStorage helpers that never throw.
 * getItem/setItem can raise SecurityError in private mode, sandboxed iframes,
 * or when storage is disabled — callers should degrade gracefully.
 */

export function getLocalStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function setLocalStorage(key: string, value: string): boolean {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
