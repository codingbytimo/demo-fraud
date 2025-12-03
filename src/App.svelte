<script>
  import "./app.css";
  import Navbar from "./components/navbar.svelte";
  import Toast from "./components/toast.svelte";
  import { currentRoute } from "./router.js";
  import { routes } from "./routes.js";

  let route = "/";
  currentRoute.subscribe(val => route = val);
</script>

<Navbar />

<Toast /> <!-- NEU: Toast Overlay -->

<svelte:component this={routes[route] || routes["/"]} />
