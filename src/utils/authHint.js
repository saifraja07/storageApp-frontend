// A tiny, non-sensitive hint that this browser had a logged-in session last
// time. It is ONLY a UX optimisation (lets logged-out visitors see the login
// page instantly). It is never trusted for security — the backend session
// check (/users/me) is still the source of truth.
const KEY = "haadicloud:hasSession";

export function hasAuthHint() {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function setAuthHint() {
  try {
    localStorage.setItem(KEY, "1");
  } catch {
    /* storage unavailable (private mode etc.) — safe to ignore */
  }
}

export function clearAuthHint() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}