import Dashboard from "./components/dashboard.svelte";
import Transfer from "./components/transfer.svelte";
import Limit from "./components/limit.svelte";

export const routes = {
  "/": Dashboard,
  "/transfer": Transfer,
  "/limit": Limit
};
