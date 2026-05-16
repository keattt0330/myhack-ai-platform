import { useState } from "react";
import { generateLinkage } from "../services/api";

function AIMatching() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);

    try {
      const data = await generateLinkage("S001", "M001");
      setResult(data);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-6">
        AI Mentor Matching
      </h1>

      <button
        onClick={handleGenerate}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Generate AI Match
      </button>

      {loading && (
        <p className="mt-6 text-lg">
          Analyzing ecosystem relationships...
        </p>
      )}

      {result && (
        <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4">
            Match Result
          </h2>

          <p>
            <strong>Match Score:</strong>{" "}
            {result.match_score}
          </p>

          <p className="mt-3">
            <strong>Justification:</strong>{" "}
            {result.justification}
          </p>

          <div className="mt-4">
            <strong>Suggested Milestones:</strong>

            <ul className="list-disc ml-6 mt-2">
              {result.suggested_milestones.map(
                (item, index) => (
                  <li key={index}>{item}</li>
                )
              )}
            </ul>
          </div>

          <div className="mt-4">
            <strong>Tags:</strong>

            <div className="flex gap-2 mt-2 flex-wrap">
              {result.reusability_tags.map(
                (tag, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AIMatching;