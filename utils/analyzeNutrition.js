// utils/analyzeNutrition.js

export function analyzeNutrition(nutrition) {
  const thresholds = {
    Sugar: { High: true },
    Salt: { High: true },
    Fat: { High: true },
    Sodium: { High: true },
  };

  let rating = '✅ Consume Regularly';
  const flagged = [];

  for (const [key, value] of Object.entries(nutrition)) {
    if (thresholds[key]?.[value]) {
      flagged.push({ key, value });
    }
  }

  if (flagged.length >= 2) {
    rating = '⛔ Do Not Take';
  } else if (flagged.length === 1) {
    rating = '⚠️ Take with Caution';
  }

  return { rating, flagged };
}
