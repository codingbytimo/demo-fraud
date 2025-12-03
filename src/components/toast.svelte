<script>
  import { toasts } from "../toastStore.js";
</script>

<style>
  .toast-container {
    position: fixed;
    top: 20px;
    right: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    z-index: 9999;
  }

  .toast {
    padding: 12px 18px;
    border-radius: 6px;
    color: white;
    animation: slideIn 0.25s ease-out;
    font-weight: bold;
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  }

  .success { background: #2ba84a; }
  .error { background: #d12f2f; }
  .info { background: #1e64c8; }
  .warning { background: #f0a500; }

  @keyframes slideIn {
    from { opacity: 0; transform: translateY(-10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
</style>

<div class="toast-container">
  {#each $toasts as t}
    <div class="toast {t.type}">
      {t.message}
    </div>
  {/each}
</div>
