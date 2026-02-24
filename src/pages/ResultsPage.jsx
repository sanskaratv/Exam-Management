 import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getResults } from "../Api/api";

export default function ResultsPage() {
  const { id } = useParams();
  const [results, setResults] = useState([]);

  useEffect(() => {
    getResults(id).then(res => setResults(res.data));
  }, [id]);

  const sorted = [...results].sort((a, b) => b.score - a.score);

  const avg =
    results.reduce((sum, r) => sum + r.score, 0) /
    (results.length || 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100 p-6">
      
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-800">
             Leaderboard
          </h2>
          <p className="text-gray-500 mt-2">
            Performance Overview
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
            <p className="text-gray-500">Average Score</p>
            <h3 className="text-2xl font-bold text-indigo-600">
              {avg.toFixed(2)}
            </h3>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
            <p className="text-gray-500">Total Attempts</p>
            <h3 className="text-2xl font-bold text-purple-600">
              {results.length}
            </h3>
          </div>
        </div>

        {/* Leaderboard Cards */}
        <div className="space-y-4">
          {sorted.map((item, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-5 rounded-2xl shadow-md transition transform hover:scale-105 
              ${
                index === 0
                  ? "bg-yellow-100 border-l-8 border-yellow-500"
                  : index === 1
                  ? "bg-gray-100 border-l-8 border-gray-400"
                  : index === 2
                  ? "bg-orange-100 border-l-8 border-orange-500"
                  : "bg-white"
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="text-xl font-bold text-gray-700">
                  #{index + 1}
                </span>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">
                    {item.candidateName}
                  </h4>
                  <p className="text-gray-500 text-sm">
                    Score: {item.score}
                  </p>
                </div>
              </div>

              {index === 0 && (
                <span className="text-yellow-600 font-bold">
                   Topper
                </span>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}