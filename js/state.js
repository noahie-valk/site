// js/state.js
let initialUserHandle = "";
try {
  initialUserHandle = localStorage.getItem("userHandle") || "";
} catch (e) {
  console.warn("localStorage is blocked or unavailable:", e);
}

export const state = {
  currentDirectory: "/",
  hostname: "compootah",
  userHandle: initialUserHandle,
  mode: initialUserHandle ? "command" : "login", // "login" | "command"
};

export function setUserHandle(handle) {
  state.userHandle = handle || "guest";
  try {
    localStorage.setItem("userHandle", state.userHandle);
  } catch (e) {
    console.warn("localStorage is blocked or unavailable:", e);
  }
  state.mode = "command";
}

export function resetToLogin() {
  state.userHandle = "";
  state.mode = "login";
  try {
    localStorage.removeItem("userHandle");
  } catch (e) {
    console.warn("localStorage is blocked or unavailable:", e);
  }
}

export function resolvePath(path) {
  if (!path) return state.currentDirectory;
  if (path.startsWith("/")) return path;
  if (state.currentDirectory === "/") return `/${path}`;
  return `${state.currentDirectory}/${path}`;
}

export function cdUp() {
  if (state.currentDirectory === "/") return false;
  state.currentDirectory =
    state.currentDirectory.substring(0, state.currentDirectory.lastIndexOf("/")) || "/";
  return true;
}

