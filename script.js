function calcROI() {
  let amount = document.getElementById("amount").value;
  let roi = amount * 1.5;
  document.getElementById("roi-result").innerText = `Projected ROI: $${roi.toFixed(2)} (after 5 days)`;
}

function deposit() {
  alert("📩 Deposit request sent to backend team.");
  window.open("https://t.me/yourtelegrampage", "_blank");
}

function withdraw() {
  alert("✅ Withdrawal request submitted.");
}
