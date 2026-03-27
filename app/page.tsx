"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function Home() {
  const [amount, setAmount] = useState("");
  const [risk, setRisk] = useState("medium");
  const [result, setResult] = useState("");

  const [history, setHistory] = useState<{
    amount: number;
    risk: string;
    date: string;
  }[]>([]);

  // 📊 Chart data (cumulative)
  let total = 0;
  const chartData = [...history].map((item, index) => {
    total += Number(item.amount);
    return {
      name: `#${index + 1}`,
      total: total,
    };
  });

  // 🧠 Main logic
  const getAIAdvice = () => {
    const amt = Number(amount);

    let meezanPercent;
    let ibkrPercent;

    if (risk === "low") {
      meezanPercent = 0.7;
      ibkrPercent = 0.3;
    } else if (risk === "high") {
      meezanPercent = 0.3;
      ibkrPercent = 0.7;
    } else {
      meezanPercent = 0.45;
      ibkrPercent = 0.55;
    }

    const meezan = amt * meezanPercent;
    const ibkr = amt * ibkrPercent;

    const assets = ["VOO", "QQQ", "Apple", "Microsoft"];
    const asset = assets[Math.floor(Math.random() * assets.length)];

    setResult(`
💼 Investment Plan (${risk})

💰 Total: ${amt} PKR

🟢 Meezan: ${meezan.toFixed(0)} PKR
🔵 IBKR: ${ibkr.toFixed(0)} PKR

📈 Buy: ${asset}
    `);

    setHistory([
      ...history,
      {
        amount: amt,
        risk,
        date: new Date().toLocaleDateString(),
      },
    ]);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: 360,
          background: "#0f172a",
          borderRadius: 20,
          padding: 20,
        }}
      >
        <h2>AutoInvest PK</h2>

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 10,
            borderRadius: 8,
          }}
        />

        <select
          value={risk}
          onChange={(e) => setRisk(e.target.value)}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 10,
            borderRadius: 8,
          }}
        >
          <option value="low">Low Risk</option>
          <option value="medium">Medium Risk</option>
          <option value="high">High Risk</option>
        </select>

        <button
          onClick={getAIAdvice}
          style={{
            width: "100%",
            padding: 12,
            marginTop: 10,
            borderRadius: 10,
            background: "#3b82f6",
            color: "white",
          }}
        >
          Generate Plan
        </button>

        {result && (
          <pre style={{ marginTop: 15, fontSize: 12 }}>
            {result}
          </pre>
        )}

        <div style={{ marginTop: 20 }}>
          <strong>
            Total Invested:{" "}
            {history.reduce((sum, item) => sum + item.amount, 0)} PKR
          </strong>
        </div>

        {history.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <LineChart width={300} height={200} data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="total" />
            </LineChart>
          </div>
        )}

        {history.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <h4>History</h4>
            {history.map((item, index) => (
              <div key={index}>
                {item.date} — {item.amount} PKR — {item.risk}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}