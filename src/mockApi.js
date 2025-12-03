let account = {
  balance: 4000,
  limit: 2000,
  transactions: [
    { id: 1, amount: -49, recipient: "Amazon", fraud: false },
    { id: 2, amount: -13.50, recipient: "McDonalds", fraud: false },
    { id: 3, amount: 2300, recipient: "Gehalt", fraud: false }
  ]
};

export async function getAccount() {
  return account;
}

export async function makeTransfer(amount, recipient) {
  if (amount > account.limit) {
    return { success: false, reason: "limit_exceeded" };
  }

  const fraud = amount >= account.limit-5;
  const id = Math.floor(Math.random() * 100000);

  account.balance -= amount;
  account.transactions.unshift({ id, amount: -amount, recipient, fraud });

  return { success: true, fraud };
}

export async function setLimit(newLimit) {
  account.limit = newLimit;
  return { success: true };
}
