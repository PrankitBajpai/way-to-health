import React, { useState } from "react";

const Diet = () => {
  const [step, setStep] = useState(1);
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [userData, setUserData] = useState({
    age: "",
    weight: "",
    height: "",
    healthGoals: "weight_loss",
    dietaryPreferences: [],
    allergies: "",
    diseases: "",
  });

  // ---------------- INPUT ----------------
  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;

    setUserData({
      ...userData,
      dietaryPreferences: checked
        ? [...userData.dietaryPreferences, name]
        : userData.dietaryPreferences.filter((i) => i !== name),
    });
  };

  // ---------------- API ----------------
  const handleSubmit = async () => {
    if (!userData.age || !userData.weight || !userData.height) {
      alert("Please fill Age, Weight and Height");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/generate-diet", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...userData,
          age: Number(userData.age),
          weight: Number(userData.weight),
          height: Number(userData.height),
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
        <h1 className="text-3xl font-bold text-emerald-400 text-center mb-8">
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
            <h2 className="text-xl font-semibold">Preferences</h2>

            {/* GOALS */}
            <select
              name="healthGoals"
              value={userData.healthGoals}
              onChange={handleChange}
              className="input"
            >
              <option value="weight_loss">Weight Loss</option>
              <option value="muscle_gain">Muscle Gain</option>
              <option value="maintenance">Maintain Weight</option>
              <option value="fat_loss">Fat Loss</option>
              <option value="bulking">Bulking</option>
            </select>

            {/* DIET PREF */}
            <div className="flex flex-wrap gap-3">
              {["vegetarian", "vegan", "keto", "high_protein"].map((pref) => (
                <label key={pref} className="flex items-center gap-2 bg-gray-800 px-3 py-2 rounded">
                  <input type="checkbox" name={pref} onChange={handleCheckboxChange} />
                  {pref}
                </label>
              ))}
            </div>

            {/* OPTIONAL FIELDS */}
            <div className="space-y-3">
              <input
                className="input"
                placeholder="Allergies (optional)"
                name="allergies"
                onChange={handleChange}
              />

              <input
                className="input"
                placeholder="Medical Conditions (optional)"
                name="diseases"
                onChange={handleChange}
              />
            </div>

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

            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Your Diet Plan</h2>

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

            <div className="bg-gray-800 p-4 rounded-xl text-center">
              <p className="text-gray-400">Daily Calories</p>
              <h3 className="text-3xl text-emerald-400 font-bold">
                {generatedPlan.calories} kcal
              </h3>
            </div>

            <div className="grid gap-4">
              {generatedPlan.meals?.map((meal, i) => (
                <div key={i} className="bg-gray-900 p-4 rounded-xl border border-gray-700">
                  <div className="flex justify-between">
                    <h4>{meal.time}</h4>
                    <span className="text-emerald-400 text-sm">
                      {meal.calories} kcal
                    </span>
                  </div>
                  <p className="text-gray-300">{meal.description}</p>
                  <p className="text-xs text-gray-500">{meal.nutrients}</p>
                </div>
              ))}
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

export default Diet;