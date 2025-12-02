import { db } from "./firebase_config";
import { collection, getDocs } from "firebase/firestore";

export async function getRatesByBranch(branchId) {
  const ref = collection(db, "branches", branchId, "rates");
  const snapshot = await getDocs(ref);

  const rates = [];
  snapshot.forEach((doc) => {
    rates.push({ id: doc.id, ...doc.data() });
  });

  return rates;
}
