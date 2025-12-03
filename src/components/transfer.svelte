<script>
  import { makeTransfer, getAccount } from "../mockApi.js";
  import { showToast } from "../toastStore.js";

  let amount = "";
  let recipient = "";
  let account = null;

  async function load() {
    account = await getAccount();
  }
  load();

  async function submit() {
    const res = await makeTransfer(Number(amount), recipient);

    if (!res.success && res.reason === "limit_exceeded") {
      showToast("Betrag überschreitet das aktuelle Limit!", "error");
      return;
    }

    if (res.fraud) {
      showToast("Überweisung erfolgreich – Möglicher Sicherheitsverstoß!", "warning");
    } else {
      showToast("Überweisung erfolgreich!", "success");
    }

    amount = "";
    recipient = "";
    load();
  }
</script>

<div class="container">
  <h2>Neue Überweisung</h2>

  {#if account}
    <p>Aktuelles Limit: <strong>{account.limit} €</strong></p>
  {/if}

  <label>Betrag (€)</label>
  <input type="number" bind:value={amount} min="1">

  <label>Empfänger</label>
  <input type="text" bind:value={recipient}>

  <button on:click={submit}>Überweisen</button>
</div>
