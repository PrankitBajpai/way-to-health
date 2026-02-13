import React, { useState, useEffect } from 'react';
import { FiRefreshCw, FiTrash2, FiPlus } from 'react-icons/fi';

const Calorie = () => {
  // Food database
  const foodDatabase = [
    { name: 'apple', calories: 95, serving: '1 medium' },
    { name: 'banana', calories: 105, serving: '1 medium' },
    { name: 'chicken breast', calories: 165, serving: '100g' },
    { name: 'rice', calories: 130, serving: '1/2 cup cooked' },
    { name: 'pasta', calories: 200, serving: '1 cup cooked' },
    { name: 'salmon', calories: 208, serving: '100g' },
    { name: 'eggs', calories: 70, serving: '1 large' },
    { name: 'bread', calories: 80, serving: '1 slice' },
    { name: 'milk', calories: 103, serving: '1 cup' },
    { name: 'yogurt', calories: 150, serving: '1 cup' },
    { name: 'cheese', calories: 113, serving: '1 oz' },
    { name: 'potato', calories: 161, serving: '1 medium' },
  ];

  const [foodEntries, setFoodEntries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [dailyTotal, setDailyTotal] = useState(0);
  const [date, setDate] = useState(new Date().toLocaleDateString());
  const [goal, setGoal] = useState(2000);

  // Calculate daily total whenever entries change
  useEffect(() => {
    const total = foodEntries.reduce((sum, entry) => sum + entry.calories, 0);
    setDailyTotal(total);
  }, [foodEntries]);

  // Handle food search
  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    if (term.length > 1) {
      const results = foodDatabase
        .filter(food => food.name.toLowerCase().includes(term))
        .slice(0, 5);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  // Add food to entries
  const addFood = (food) => {
    const newEntry = {
      id: Date.now(),
      name: food.name,
      calories: food.calories,
      serving: food.serving,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setFoodEntries(prev => [...prev, newEntry]);
    setSearchTerm('');
    setSearchResults([]);
  };

  // Remove food from entries
  const removeFood = (id) => {
    setFoodEntries(prev => prev.filter(entry => entry.id !== id));
  };

  // Reset daily entries
  const resetDaily = () => {
    setFoodEntries([]);
  };

  // Manually add custom food
  const addCustomFood = () => {
    const calories = parseInt(searchTerm);
    if (searchTerm && !isNaN(calories)) {
      const newEntry = {
        id: Date.now(),
        name: 'Custom Food',
        calories,
        serving: '1 serving',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setFoodEntries(prev => [...prev, newEntry]);
      setSearchTerm('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Calorie Tracker</h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">{date}</span>
          </div>

          {/* Daily Progress */}
          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Daily Goal: {goal} kcal
              </span>
              <span className={`text-sm font-medium ${
                dailyTotal > goal ? 'text-red-500' : 'text-green-500'
              }`}>
                {dailyTotal} / {goal} kcal
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
              <div 
                className={`h-2.5 rounded-full ${
                  dailyTotal > goal ? 'bg-red-500' : 'bg-blue-500'
                }`}
                style={{ width: `${Math.min(100, (dailyTotal / goal) * 100)}%` }}
              ></div>
            </div>
          </div>

          {/* Food Search */}
          <div className="relative mb-6">
            <div className="flex">
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-l-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Search food or enter calories..."
              />
              <button
                onClick={addCustomFood}
                className="px-3 bg-blue-500 hover:bg-blue-600 text-white rounded-r-md"
              >
                <FiPlus className="h-5 w-5" />
              </button>
            </div>
            
            {searchResults.length > 0 && (
              <div className="absolute z-10 mt-1 w-full bg-white dark:bg-gray-700 shadow-lg rounded-md max-h-60 overflow-auto">
                {searchResults.map((food, index) => (
                  <div
                    key={`${food.name}-${index}`}
                    className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer flex justify-between"
                    onClick={() => addFood(food)}
                  >
                    <span className="text-gray-800 dark:text-white">{food.name}</span>
                    <span className="text-gray-500 dark:text-gray-300">{food.calories} kcal</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Food Entries */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-medium text-gray-800 dark:text-white">Today's Food</h3>
              <button
                onClick={resetDaily}
                className="text-sm text-blue-500 hover:text-blue-700 dark:hover:text-blue-400 flex items-center"
              >
                <FiRefreshCw className="mr-1" /> Reset
              </button>
            </div>

            {foodEntries.length === 0 ? (
              <div className="text-center py-4 text-gray-500 dark:text-gray-400">
                No food entries yet. Add some food to track your calories!
              </div>
            ) : (
              <div className="space-y-3">
                {foodEntries.map((entry) => (
                  <div key={entry.id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-800 dark:text-white">{entry.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {entry.serving} • {entry.time}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className="font-medium text-gray-800 dark:text-white mr-3">{entry.calories} kcal</span>
                      <button
                        onClick={() => removeFood(entry.id)}
                        className="text-red-500 hover:text-red-700"
                        aria-label="Delete entry"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Nutrition Summary */}
          <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg">
            <h3 className="text-lg font-medium text-blue-800 dark:text-blue-200 mb-2">Daily Summary</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-blue-600 dark:text-blue-300">Total Calories</div>
                <div className="text-xl font-bold text-blue-800 dark:text-blue-100">{dailyTotal} kcal</div>
              </div>
              <div>
                <div className="text-sm text-blue-600 dark:text-blue-300">Remaining</div>
                <div className={`text-xl font-bold ${
                  goal - dailyTotal < 0 ? 'text-red-500' : 'text-blue-800 dark:text-blue-100'
                }`}>
                  {Math.max(0, goal - dailyTotal)} kcal
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calorie;