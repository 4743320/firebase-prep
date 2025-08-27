// src/getScores.js
import { collection, getDocs, query, orderBy, where } from "firebase/firestore";
import { db, auth } from "../firebaseConfig";

export const getLatestScoresByModule = async () => {
  try {
    const user = auth.currentUser;
    if (!user) {
      console.error("⚠️ No user logged in");
      return {};
    }

    const q = query(
      collection(db, "scores"),
      where("uid", "==", user.uid), // only current user's scores
      orderBy("createdAt", "desc")  // newest first
    );

    const querySnapshot = await getDocs(q);

    // ✅ Keep only the latest score per module
    const latestScores = {};
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      if (!latestScores[data.module]) {
        latestScores[data.module] = { id: doc.id, ...data };
      }
    });

    return latestScores;
  } catch (error) {
    console.error("❌ Error fetching scores:", error);
    return {};
  }
};
