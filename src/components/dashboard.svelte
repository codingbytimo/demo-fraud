<script>
  import { getAccount } from "../mockApi.js";
  let data = null;

  async function load() {
    data = await getAccount();
  }
  load();
</script>

<style>
  .dashboard {
    max-width: 1100px;
    margin: 30px auto;
    padding: 20px;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 20px;
  }

  .card {
    background: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 3px 15px rgba(0,0,0,0.1);
    border-left: 6px solid var(--blue);
    transition: transform 0.15s ease;
  }

  .card:hover {
    transform: translateY(-3px);
  }

  .title {
    font-size: 24px;
    margin-bottom: 10px;
    color: var(--blue-dark);
    font-weight: bold;
  }

  .value {
    font-size: 32px;
    font-weight: bold;
    margin: 15px 0;
    color: var(--blue);
  }

  .transactions {
    max-height: 350px;
    overflow-y: auto;
    padding-right: 5px;
  }

  .transaction {
    display: flex;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom: 1px solid #eee;
  }

  .transaction:last-child {
    border-bottom: none;
  }

  .recipient {
    font-weight: bold;
  }

  .amount {
    font-size: 15px;
  }

  .fraud {
    color: red;
    font-weight: bold;
    margin-left: 8px;
  }

  .positive {
    color: #2ba84a;
  }

  .negative {
    color: #d12f2f;
  }
</style>

<div class="dashboard">
  {#if data}

    <!-- GRID -->
    <div class="grid">

      <!-- BALANCE CARD -->
      <div class="card">
        <div class="title">Kontostand</div>
        <div class="value">{data.balance.toFixed(2)} €</div>
        <p>Dies ist Ihr verfügbarer Betrag.</p>
      </div>

      <!-- LIMIT CARD -->
      <div class="card">
        <div class="title">Überweisungslimit</div>
        <div class="value">{data.limit} €</div>
        <p>Maximaler Betrag pro Überweisung.</p>
      </div>

      <!-- TRANSACTIONS CARD -->
      <div class="card">
        <div class="title">Letzte Transaktionen</div>

        <div class="transactions">
          {#each data.transactions as t}
            <div class="transaction">
              <div>
                <div class="recipient">{t.recipient}</div>
                {#if t.fraud}
                  <span class="fraud">Überprüfung notwendig!</span>
                {/if}
              </div>

              <div class="amount {t.amount > 0 ? 'positive' : 'negative'}">
                {t.amount} €
              </div>
            </div>
          {/each}
        </div>
      </div>

    </div>
  {/if}
</div>
