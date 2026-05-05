import React, { useState, useEffect } from "react";
import { FiRefreshCw, FiTrash2, FiPlus, FiLoader } from "react-icons/fi";
import { motion } from "framer-motion";

const Calorie = () => {
  const [foodEntries, setFoodEntries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dailyTotal, setDailyTotal] = useState(0);

  // ✅ FIXED (no default value)
  const [goal, setGoal] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  // ✅ safe numeric goal
  const numericGoal = Number(goal) || 2000;

  useEffect(() => {
    const total = foodEntries.reduce((sum, e) => sum + e.calories, 0);
    setDailyTotal(total);
  }, [foodEntries]);

  // ---------------- AI CALL ----------------
  const analyzeFoodWithAI = async () => {
    if (!searchTerm.trim()) return;

    if (!isNaN(searchTerm)) {
      addEntry("Custom Calories", Number(searchTerm), "manual", "manual");
      setSearchTerm("");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/analyze-food", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ food_query: searchTerm }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error("AI failed");

      addEntry(
        data.name,
        data.calories,
        data.serving,
        data._source || "ai"
      );
    } catch (err) {
      console.log("AI FAILED → fallback");
      addEntry(searchTerm, 200, "estimated", "fallback");
    } finally {
      setIsLoading(false);
      setSearchTerm("");
    }
  };

  // ---------------- ADD ENTRY ----------------
  const addEntry = (name, calories, serving, source) => {
    const newEntry = {
      id: Date.now(),
      name,
      calories: Number(calories),
      serving,
      source,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setFoodEntries((prev) => [...prev, newEntry]);
  };

  const removeFood = (id) => {
    setFoodEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const resetDaily = () => setFoodEntries([]);

  return (
    <div className="min-h-screen bg-gray-950 text-white flex justify-center p-6">
      <div className="w-full max-w-md">

        {/* HEADER */}
        <h1 className="text-3xl font-bold text-emerald-400 mb-6 text-center">
          AI Calorie Tracker
        </h1>

        {/* GOAL INPUT */}
        <div className="mb-6">
          <input
            type="number"
            value={goal}
            placeholder="2000"
            onChange={(e) => setGoal(e.target.value)}
            onBlur={() => {
              if (!goal) setGoal(2000); // optional UX
            }}
            className="input text-center"
          />
        </div>

        {/* PROGRESS */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>{dailyTotal} kcal</span>
            <span>{numericGoal} kcal</span>
          </div>

          <div className="w-full bg-gray-800 h-3 rounded-full">
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: `${Math.min(100, (dailyTotal / numericGoal) * 100)}%`,
              }}
              className={`h-3 rounded-full ${
                dailyTotal > numericGoal ? "bg-red-500" : "bg-emerald-500"
              }`}
            />
          </div>
        </div>

        {/* INPUT */}
        <div className="flex gap-2 mb-6">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && analyzeFoodWithAI()}
            placeholder="e.g. 2 eggs + toast"
            className="input flex-1"
          />

          <button onClick={analyzeFoodWithAI} className="btn">
            {isLoading ? <FiLoader className="animate-spin" /> : <FiPlus />}
          </button>
        </div>

        {/* LIST */}
        <div className="space-y-3 max-h-[300px] overflow-y-auto mb-6">
          {foodEntries.length === 0 ? (
            <p className="text-gray-500 text-center">
              Start adding food 🍽️
            </p>
          ) : (
            foodEntries.map((entry) => (
              <div
                key={entry.id}
                className="bg-gray-900 p-4 rounded-xl border border-gray-700 flex justify-between"
              >
                <div>
                  <p className="font-semibold capitalize">{entry.name}</p>
                  <p className="text-xs text-gray-400">
                    {entry.serving} • {entry.time}
                  </p>

                  <span
                    className={`text-[10px] px-2 py-1 rounded mt-1 inline-block ${
                      entry.source === "ai"
                        ? "bg-green-600"
                        : entry.source === "fallback"
                        ? "bg-red-600"
                        : "bg-gray-600"
                    }`}
                  >
                    {entry.source}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 font-bold">
                    {entry.calories}
                  </span>

                  <button onClick={() => removeFood(entry.id)}>
                    <FiTrash2 className="text-red-500" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* SUMMARY */}
        <div className="bg-gray-900 p-4 rounded-xl border border-gray-700 mb-4">
          <p className="text-gray-400 text-sm">Remaining</p>
          <h2 className="text-2xl font-bold">
            {Math.max(0, numericGoal - dailyTotal)} kcal
          </h2>
        </div>

        {/* RESET */}
        <button className="btn w-full" onClick={resetDaily}>
          <FiRefreshCw />
        </button>
      </div>
    </div>
  );
};

export default Calorie;