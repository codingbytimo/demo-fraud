<script>
  import { getAccount, setLimit } from "../mockApi.js";
  import { showToast } from "../toastStore.js";

  let current = 0;
  let newLimit = "";

  async function load() {
    const acc = await getAccount();
    current = acc.limit;
  }
  load();

  async function submit() {
    await setLimit(Number(newLimit));
    showToast("Limit erfolgreich aktualisiert!", "success");
    newLimit = "";
    load();
  }
</script>

<div class="container">
  <h2>Überweisungslimit ändern</h2>

  <p>Aktuelles Limit: <strong>{current} €</strong></p>

  <label>Neues Limit</label>
  <input type="number" min="1" bind:value={newLimit}>

  <button on:click={submit}>Speichern</button>
</div>
