import { useEffect, useState } from "react";
import { getAssessments } from "../Api/api";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/background.webp";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAssessments().then(res => setData(res.data));
  }, []);

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat p-6"
      style={{
        backgroundImage: `url(${bgImage})`
      }}
    >

      <div className="min-h-screen bg-black/40 backdrop-blur-sm p-6">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <h2 className="text-4xl font-bold text-center text-white mb-10">
            Candidate Assessments
          </h2>

          {/* Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {data.map(item => (
              <div
                key={item.id}
                className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                    {item.title}
                  </h3>

                  <div className="space-y-2 text-gray-600">
                    <p>
                      <span className="font-medium">Duration:</span> {item.duration} mins
                    </p>
                    <p>
                      <span className="font-medium">Total Marks:</span> {item.totalMarks}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => navigate(`/attempt/${item.id}`)}
                    className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition duration-300"
                  >
                    Start
                  </button>

                  <button
                    onClick={() => navigate(`/results/${item.id}`)}
                    className="flex-1 border border-indigo-600 text-indigo-600 py-2 rounded-lg hover:bg-indigo-600 hover:text-white transition duration-300"
                  >
                    Results
                  </button>
                </div>
              </div>
            ))}
          </div>

          {data.length === 0 && (
            <div className="text-center text-white mt-10">
              No assessments available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}