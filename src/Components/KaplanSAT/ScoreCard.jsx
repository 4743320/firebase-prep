// import React, { useEffect, useState } from "react";
// import { getLatestScoresByModule } from "../getScore";

// const ScoreCard = () => {
//   const [scores, setScores] = useState({});

//   useEffect(() => {
//     const fetchScores = async () => {
//       const data = await getLatestScoresByModule();
//       setScores(data);
//     };
//     fetchScores();
//   }, []);

//   return (
//     <div className="score-card">
//       <h2>📊 Latest Scores</h2>
//       {Object.keys(scores).length > 0 ? (
//         <ul>
//           {Object.entries(scores).map(([module, scoreData]) => (
//             <li key={module}>
//               <strong>{module}:</strong> {scoreData.score}
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>No scores found.</p>
//       )}
//     </div>
//   );
// };

// export default ScoreCard;

import React, { useEffect, useState } from "react";
import { getLatestScoresByModule } from "../getScore";
import { useAuth } from '../../AuthContext'; // ✅ get user info from context

const ScoreCard = () => {
  const [scores, setScores] = useState({});
  const { user } = useAuth(); // ✅ current logged-in user

  useEffect(() => {
    const fetchScores = async () => {
      const data = await getLatestScoresByModule();
      setScores(data);
    };
    fetchScores();
  }, []);

  return (
    <div className="score-card">
      <h2>📊 Latest Scores</h2>

      {/* ✅ User info */}
      {user && (
        <div className="user-info" style={{ marginBottom: "1rem" }}>
          <img
            src={user.photoURL || "https://via.placeholder.com/50"} // default logo if none
            alt="User avatar"
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              marginRight: "10px",
            }}
          />
          <div>
            <p><strong>Name:</strong> {user.displayName || "No name set"}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>
        </div>
      )}

      {/* ✅ Scores list */}
      {Object.keys(scores).length > 0 ? (
        <ul>
          {Object.entries(scores).map(([module, scoreData]) => (
            <li key={module}>
              <strong>{module}:</strong> {scoreData.score}
            </li>
          ))}
        </ul>
      ) : (
        <p>No scores found.</p>
      )}
    </div>
  );
};

export default ScoreCard;
