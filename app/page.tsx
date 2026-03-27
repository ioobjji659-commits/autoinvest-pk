"use client";
import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function Home() {
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);
  const [risk, setRisk] = useState("medium");
  const [history, setHistory] = useState([]);

  // Load saved history
  useEffect(() => {
    const saved = localStorage.getItem("history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  // Chart data (correct order + cumulative)
  let total = 0;
  const chartData = [...history].reverse().map((item, index) => {
    total += Number(item.amount);
    return {
      name: `#${index + 1}`,
      total: total,
    };
  });

  const getAIAdvice = async () => {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount, risk }),
    });

    const data = await res.json();

    const newHistory = [
      {
        amount,
        risk,
        result: data.result,
        date: new Date().toLocaleDateString(),
      },
      ...history,
    ];

    setResult(data.result);
    setHistory(newHistory);
    localStorage.setItem("history", JSON.stringify(newHistory));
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
          boxShadow: "0 0 40px rgba(0,0,0,0.5)",
        }}
      >
        <h2 style={{ marginBottom: 5 }}>AutoInvest PK</h2>
        <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 20 }}>
          Smart Investing Engine
        </p>

        <input
          type="number"
          placeholder="Enter amount (PKR)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            borderRadius: 10,
            border: "none",
            marginBottom: 10,
            background: "#1e293b",
            color: "white",
          }}
        />

        <select
          value={risk}
          onChange={(e) => setRisk(e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            borderRadius: 10,
            marginBottom: 15,
            background: "#1e293b",
            color: "white",
            border: "none",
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
            padding: 14,
            borderRadius: 10,
            border: "none",
            background: "linear-gradient(90deg,#3b82f6,#06b6d4)",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Generate Plan
        </button>

        {result && (
          <div
            style={{
              marginTop: 20,
              padding: 15,
              background: "#1e293b",
              borderRadius: 12,
            }}
          >
            <pre style={{ whiteSpace: "pre-wrap", fontSize: 12 }}>
              {result}
            </pre>
          </div>
        )}

        <div style={{ marginTop: 20, fontSize: 14 }}>
          Total Invested:{" "}
          <strong>
            {history.reduce((sum, item) => sum + Number(item.amount), 0)} PKR
          </strong>
        </div>

        <div style={{ marginTop: 15 }}>
          <LineChart width={300} height={180} data={chartData}>
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Line type="monotone" dataKey="total" stroke="#38bdf8" />
          </LineChart>
        </div>

        {history.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <h4 style={{ fontSize: 14 }}>History</h4>
            {history.map((item, index) => (
              <div
                key={index}
                style={{
                  fontSize: 12,
                  marginTop: 6,
                  padding: 8,
                  background: "#020617",
                  borderRadius: 8,
                }}
              >
                {item.date} — {item.amount} PKR — {item.risk}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}