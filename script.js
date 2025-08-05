function calculateROI() {
  const amount = document.getElementById("investment").value;
  if (!amount || isNaN(amount)) {
    document.getElementById("roiResult").innerText = "Please enter a valid number.";
    return;
  }
  const roi = amount * 1.75; // Simulated 75% return
  document.getElementById("roiResult").innerText = `Projected ROI: $${roi.toFixed(2)}`;
}

function fetchBTC() {
  fetch("https://api.coindesk.com/v1/bpi/currentprice/USD.json")
    .then((res) => res.json())
    .then((data) => {
      const rate = data.bpi.USD.rate;
      document.getElementById("btcRate").innerText = `1 BTC = $${rate}`;
    })
    .catch(() => {
      document.getElementById("btcRate").innerText = "Error fetching BTC rate.";
    });
}

window.onload = fetchBTC;
