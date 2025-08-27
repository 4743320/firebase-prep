import { db, auth } from "../firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export const saveScore = async (moduleName, score) => {
  try {
    const user = auth.currentUser;
    if (!user) {
      console.error("⚠️ No user logged in");
      return;
    }

    await addDoc(collection(db, "scores"), {
      uid: user.uid,
      module: moduleName,
      score: score,
      createdAt: serverTimestamp(),
    });

    console.log(`✅ Score saved for ${moduleName}: ${score}`);
  } catch (error) {
    console.error("❌ Error saving score:", error);
  }
};
