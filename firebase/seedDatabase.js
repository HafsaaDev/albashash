import { db } from "./firebase_config";
import { doc, setDoc } from "firebase/firestore";

// ---- 4 BRANCHES ----
const branches = [
  "nungwi",
  "forodhani",
  "airport",
  "paje"
];

// ---- 10 CURRENCIES WITH FULL NAMES ----
const currencies = {
  "USD": "US Dollar (USD)",
  "EUR": "Euro (EUR)",
  "GBP": "British Pound (GBP)",
  "KES": "Kenyan Shilling (KES)",
  "UGX": "Ugandan Shilling (UGX)",
  "ZAR": "South African Rand (ZAR)",
  "CNY": "Chinese Yuan (CNY)",
  "INR": "Indian Rupee (INR)",
  "CAD": "Canadian Dollar (CAD)",
  "AED": "UAE Dirham (AED)"
};

// ---- DEFAULT BUY/SELL RATES (you can change later) ----
const defaultRates = {
  USD: { buy: 2400, sell: 2450 },
  EUR: { buy: 2600, sell: 2660 },
  GBP: { buy: 3000, sell: 3080 },
  KES: { buy: 15, sell: 17 },
  UGX: { buy: 0.55, sell: 0.60 },
  ZAR: { buy: 130, sell: 150 },
  CNY: { buy: 330, sell: 350 },
  INR: { buy: 28, sell: 32 },
  CAD: { buy: 1700, sell: 1800 },
  AED: { buy: 600, sell: 630 },
};


// ---- MAIN FUNCTION TO SEED THE DATABASE ----
export async function seedDatabase() {
  try {
    for (let branch of branches) {
      for (let code in currencies) {
        const fullName = currencies[code];
        const { buy, sell } = defaultRates[code];

        await setDoc(
          doc(db, "branches", branch, "rates", code),
          {
            name: fullName,
            currency: code,
            buy,
            sell,
            updatedAt: new Date(),
          },
          { merge: true }
        );
      }
    }

    console.log("🔥 Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}
