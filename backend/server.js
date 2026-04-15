const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const API_KEY = process.env.API_KEY;

function calculateRSI(prices, period = 14) {
  let gains = 0;
  let losses = 0;

  for (let i = 1; i <= period; i++) {
    let diff = prices[i] - prices[i - 1];
    if (diff >= 0) gains += diff;
    else losses -= diff;
  }

  let rs = gains / losses;
  return 100 - (100 / (1 + rs));
}

app.get("/signal/:symbol", async (req, res) => {
  const symbol = req.params.symbol;

  try {
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${API_KEY}`
    );

    const data = response.data["Time Series (Daily)"];

    if (!data) {
      return res.status(400).json({ error: "Invalid symbol or API limit hit" });
    }

    const prices = Object.values(data)
      .slice(0, 20)
      .map(d => parseFloat(d["4. close"]));

    const rsi = calculateRSI(prices);

    let signal = "HOLD";
    if (rsi < 30) signal = "BUY";
    if (rsi > 70) signal = "SELL";

    res.json({ symbol, rsi, signal });

  } catch (err) {
    res.status(500).send("Server error");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));
