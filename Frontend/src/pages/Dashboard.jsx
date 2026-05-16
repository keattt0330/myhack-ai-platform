import { mentors } from "../data/mentors";
import { startups } from "../data/startups";
import { generateMatches } from "../utils/matchEngine";

const Dashboard = () => {
  const startup = startups[0];

  const matches = generateMatches(startup, mentors);

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Mentor Matching Dashboard</h1>

      <h2>Startup</h2>

      <p>{startup.startup_name}</p>

      <h2>Top Matches</h2>

      {matches.map((match) => (
        <div
          key={match.mentor.mentor_id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "10px",
          }}
        >
          <h3>{match.mentor.name}</h3>

          <p>Industry: {match.mentor.industry}</p>

          <p>Score: {match.score}%</p>

          <p>{match.reason}</p>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;