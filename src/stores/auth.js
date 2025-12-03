// src/stores/auth.js
import { writable } from "svelte/store";

export const user = writable(null);

export function setUser(u) {
  user.set(u);
}

export function clearUser() {
  user.set(null);
}
