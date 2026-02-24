import { useState } from "react";

export default function CandidateForm({ candidate, setCandidate, onStart }) {
  const [errors, setErrors] = useState({});

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleStart = () => {
    let newErrors = {};

    if (!candidate.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!candidate.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(candidate.email)) {
      newErrors.email = "Invalid email format";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onStart();
  };

 
  const handleNameChange = (e) => {
    const value = e.target.value;

    setCandidate({ ...candidate, name: value });

    if (value.trim()) {
      setErrors((prev) => ({ ...prev, name: "" }));
    }
  };

 
  const handleEmailChange = (e) => {
    const value = e.target.value;

    setCandidate({ ...candidate, email: value });

    if (value.trim()) {
      setErrors((prev) => ({ ...prev, email: "" }));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-purple-100 p-4">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Enter Your Details
        </h2>

        <div className="space-y-4">

          <div>
            <input
              type="text"
              placeholder="Full Name"
              value={candidate.name}
              onChange={handleNameChange}
              className={`w-full border rounded-xl p-3 outline-none transition
                ${errors.name 
                  ? "border-red-500 focus:ring-2 focus:ring-red-400" 
                  : "border-gray-300 focus:ring-2 focus:ring-indigo-400"
                }`}
            />
            <p className="text-red-500 text-sm mt-1 min-h-[20px]">
              {errors.name || ""}
            </p>
          </div>

          <div>
            <input
              type="email"
              placeholder="Email Address"
              value={candidate.email}
              onChange={handleEmailChange}
              className={`w-full border rounded-xl p-3 outline-none transition
                ${errors.email 
                  ? "border-red-500 focus:ring-2 focus:ring-red-400" 
                  : "border-gray-300 focus:ring-2 focus:ring-indigo-400"
                }`}
            />
            <p className="text-red-500 text-sm mt-1 min-h-[20px]">
              {errors.email || ""}
            </p>
          </div>

          <button
            onClick={handleStart}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Start Assessment  
          </button>

        </div>
      </div>
    </div>
  );
}