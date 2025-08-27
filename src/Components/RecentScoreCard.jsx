import React, { useEffect, useState } from "react";
import { db } from "../firebaseConfig";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import "./RecentScoreCard.css";

const RecentScoreCard = () => {
  const [recentScore, setRecentScore] = useState(null);

  useEffect(() => {
    const fetchRecentScore = async () => {
      try {
        const scoresRef = collection(db, "satScores");
        const q = query(scoresRef, orderBy("timestamp", "desc"), limit(1));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          setRecentScore(querySnapshot.docs[0].data());
        }
      } catch (error) {
        console.error("Error fetching recent score:", error);
      }
    };

    fetchRecentScore();
  }, []);

  return (
    <div className="recent-score-card">
      {recentScore ? (
        <>
          <h3>Most Recent SAT Score</h3>
          <p><strong>Score:</strong> {recentScore.score}</p>
          <p><strong>Total Questions:</strong> {recentScore.total}</p>
          <p><strong>Date:</strong> {new Date(recentScore.timestamp.toDate()).toLocaleString()}</p>
        </>
      ) : (
        <p>No recent score found.</p>
      )}
    </div>
  );
};

export default RecentScoreCard;
