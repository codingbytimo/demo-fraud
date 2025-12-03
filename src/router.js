import { writable } from "svelte/store";
import { routes } from "./routes";

export const currentRoute = writable("/");

export function goto(path) {
  currentRoute.set(path);
  window.history.pushState({}, "", path);
}

window.onpopstate = () => {
  currentRoute.set(window.location.pathname);
};
