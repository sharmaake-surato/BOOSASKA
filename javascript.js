document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("taxForm");

  form.addEventListener("submit", (e) => {
    const amount = form.amount.value;
    const date = form.date.value;

    if (amount <= 0) {
      alert("⚠ Lacagta waa in ay ka weyn tahay 0!");
      e.preventDefault();
    }

    if (!date) {
      alert("⚠ Fadlan geli taariikh sax ah!");
      e.preventDefault();
    }
  });
});
