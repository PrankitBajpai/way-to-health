import React, { useState } from "react";

const WorkoutPlan = () => {
  const [step, setStep] = useState(1);
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [userData, setUserData] = useState({
    age: "",
    weight: "",
    height: "",
    fitnessLevel: "beginner",
    workoutDays: 3,
    goals: "strength",
    equipment: [],
    injuries: "",
  });

  // ---------------- INPUT ----------------
  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;

    setUserData({
      ...userData,
      equipment: checked
        ? [...userData.equipment, name]
        : userData.equipment.filter((i) => i !== name),
    });
  };

  // ---------------- API ----------------
  const handleSubmit = async () => {
    if (!userData.age || !userData.weight || !userData.height) {
      alert("Please fill Age, Weight, Height");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/generate-workout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...userData,
          age: Number(userData.age),
          weight: Number(userData.weight),
          height: Number(userData.height),
          workoutDays: Number(userData.workoutDays),
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.detail);

      console.log("SOURCE:", data._source);

      setGeneratedPlan(data);
      setStep(3);
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- UI ----------------
  return (
    <div className="min-h-screen bg-gray-950 text-white flex justify-center p-6">
      <div className="w-full max-w-3xl">

        {/* HEADER */}
        <h1 className="text-3xl font-bold text-blue-400 text-center mb-8">
          Way To Health AI 
        </h1>

        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Basic Info</h2>

            <input className="input" placeholder="Age" name="age" onChange={handleChange} />
            <input className="input" placeholder="Weight (kg)" name="weight" onChange={handleChange} />
            <input className="input" placeholder="Height (cm)" name="height" onChange={handleChange} />

            <button className="btn w-full" onClick={() => setStep(2)}>
              Next →
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Workout Preferences</h2>

            {/* FITNESS LEVEL */}
            <select
              name="fitnessLevel"
              value={userData.fitnessLevel}
              onChange={handleChange}
              className="input"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>

            {/* GOALS */}
            <select
              name="goals"
              value={userData.goals}
              onChange={handleChange}
              className="input"
            >
              <option value="strength">Strength</option>
              <option value="hypertrophy">Muscle Growth</option>
              <option value="fat_loss">Fat Loss</option>
              <option value="endurance">Endurance</option>
            </select>

            {/* WORKOUT DAYS */}
            <div>
              <label className="text-gray-400">
                Workout Days: {userData.workoutDays}
              </label>
              <input
                type="range"
                name="workoutDays"
                min="2"
                max="6"
                value={userData.workoutDays}
                onChange={handleChange}
                className="w-full"
              />
            </div>

            {/* EQUIPMENT */}
            <div className="flex flex-wrap gap-3">
              {["dumbbells", "barbell", "bands", "bodyweight"].map((item) => (
                <label key={item} className="flex items-center gap-2 bg-gray-800 px-3 py-2 rounded">
                  <input type="checkbox" name={item} onChange={handleCheckboxChange} />
                  {item}
                </label>
              ))}
            </div>

            {/* OPTIONAL */}
            <input
              className="input"
              placeholder="Injuries (optional)"
              name="injuries"
              onChange={handleChange}
            />

            <div className="flex justify-between">
              <button className="btn-outline" onClick={() => setStep(1)}>
                Back
              </button>

              <button className="btn" onClick={handleSubmit}>
                {isLoading ? "Generating..." : "Generate Plan"}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 RESULT */}
        {step === 3 && generatedPlan && (
          <div className="space-y-6">

            {/* HEADER */}
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Workout Plan</h2>

              <span
                className={`px-3 py-1 rounded text-sm ${
                  generatedPlan._source === "ai"
                    ? "bg-green-600"
                    : "bg-red-600"
                }`}
              >
                {generatedPlan._source === "ai" ? "AI" : "Fallback"}
              </span>
            </div>

            {/* SUMMARY */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-800 p-4 rounded-xl text-center">
                <p className="text-gray-400 text-sm">Intensity</p>
                <h3 className="text-blue-400 font-bold">
                  {generatedPlan.intensity}
                </h3>
              </div>

              <div className="bg-gray-800 p-4 rounded-xl text-center">
                <p className="text-gray-400 text-sm">Duration</p>
                <h3 className="font-bold">{generatedPlan.duration}</h3>
              </div>

              <div className="bg-gray-800 p-4 rounded-xl text-center">
                <p className="text-gray-400 text-sm">Focus</p>
                <h3 className="text-sm">
                  {generatedPlan.focusAreas?.join(", ")}
                </h3>
              </div>
            </div>

            {/* DAYS */}
            <div className="space-y-4">
              {generatedPlan.days?.map((day, i) => (
                <div key={i} className="bg-gray-900 p-4 rounded-xl border border-gray-700">
                  <h4 className="font-semibold mb-2">
                    {day.day} - {day.focus}
                  </h4>

                  {day.exercises?.map((ex, j) => (
                    <div key={j} className="flex justify-between text-sm text-gray-300">
                      <span>{ex.name}</span>
                      <span>
                        {ex.sets} x {ex.reps}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* RECOMMENDATIONS */}
            <div>
              <h3 className="font-semibold mb-2">Recommendations</h3>
              <ul className="list-disc list-inside text-gray-300">
                {generatedPlan.recommendations?.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            <button
              className="btn w-full"
              onClick={() => {
                setStep(1);
                setGeneratedPlan(null);
              }}
            >
              Generate New Plan
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkoutPlan;