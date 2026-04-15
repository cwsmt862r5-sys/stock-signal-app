import React, { useState } from "react";
import axios from "axios";

function App() {
  const [symbol, setSymbol] = useState("");
  const [data, setData] = useState(null);

  const getSignal = async () => {
    const res = await axios.get(
      `https://YOUR-RENDER-URL.onrender.com/signal/${symbol}`
    );
    setData(res.data);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Stock Signal App</h1>
      <input
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
        placeholder="AAPL"
      />
      <button onClick={getSignal}>Get Signal</button>

      {data && (
        <div>
          <h2>{data.symbol}</h2>
          <p>RSI: {data.rsi}</p>
          <p>Signal: {data.signal}</p>
        </div>
      )}
    </div>
  );
}

export default App;
