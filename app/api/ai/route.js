export async function POST(req) {
  const { amount, risk } = await req.json();

  // 🔹 Risk allocation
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

  const meezan = amount * meezanPercent;
  const ibkr = amount * ibkrPercent;

  // 🔹 Smart asset rotation (no repeat)
  let lastAsset = global.lastAsset || null;

  const assets = ["VOO", "QQQ", "Apple", "Microsoft"];

  const availableAssets = assets.filter(a => a !== lastAsset);

  const asset =
    availableAssets[Math.floor(Math.random() * availableAssets.length)];

  global.lastAsset = asset;

  // 🔹 Reason logic
  let reason = "";

  if (asset === "VOO") {
    reason = "Broad market ETF for stable long-term growth";
  } else if (asset === "QQQ") {
    reason = "Tech-focused ETF for higher growth potential";
  } else if (asset === "Apple") {
    reason = "Strong global company with consistent performance";
  } else if (asset === "Microsoft") {
    reason = "Diversification into enterprise tech leader";
  }

  return Response.json({
    result: `
💼 Investment Plan (Risk: ${risk})

💰 Total: ${amount} PKR

🟢 Meezan: ${meezan.toFixed(0)} PKR
🔵 IBKR: ${ibkr.toFixed(0)} PKR

📈 Buy: ${asset}

🧠 Reason:
${reason}
    `,
  });
}