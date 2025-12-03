<script>
  import { goto } from '../router.js';
</script>

<nav style="background: var(--blue); padding: 12px; color: white;">
  <span style="font-size: 20px; font-weight: bold; cursor:pointer;" on:click={() => goto("/")}>VR Bank XYZ</span>

  <div style="margin-top: 8px;">
    <button on:click={() => goto("/")} style="margin-right: 6px;">Dashboard</button>
    <button on:click={() => goto("/transfer")} style="margin-right: 6px;">Überweisung</button>
    <button on:click={() => goto("/limit")}>Limit ändern</button>
  </div>
</nav>
