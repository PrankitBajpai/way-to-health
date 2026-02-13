import React, { useState } from 'react';

const Diet = () => {
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState({
    age: '',
    gender: 'male',
    weight: '',
    height: '',
    activityLevel: 'sedentary',
    dietaryPreferences: [],
    healthGoals: 'weight_loss',
    allergies: '',
    existingConditions: ''
  });
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    if (checked) {
      setUserData(prev => ({
        ...prev,
        dietaryPreferences: [...prev.dietaryPreferences, name]
      }));
    } else {
      setUserData(prev => ({
        ...prev,
        dietaryPreferences: prev.dietaryPreferences.filter(item => item !== name)
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockPlan = {
        goal: userData.healthGoals,
        calories: Math.round((userData.gender === 'male' ? 66.5 : 55.5) + 
                 (13.75 * userData.weight) + 
                 (5.003 * userData.height) - 
                 (6.755 * userData.age)),
        meals: [
          {
            time: "Breakfast",
            description: "Oatmeal with berries and nuts",
            calories: 350,
            nutrients: "High in fiber and antioxidants"
          },
          {
            time: "Morning Snack",
            description: "Greek yogurt with honey",
            calories: 200,
            nutrients: "Rich in protein and probiotics"
          },
          {
            time: "Lunch",
            description: "Grilled chicken with quinoa and steamed vegetables",
            calories: 500,
            nutrients: "Balanced macros with lean protein"
          },
          {
            time: "Afternoon Snack",
            description: "Handful of almonds and an apple",
            calories: 250,
            nutrients: "Healthy fats and fiber"
          },
          {
            time: "Dinner",
            description: "Baked salmon with sweet potato and asparagus",
            calories: 450,
            nutrients: "Omega-3 fatty acids and complex carbs"
          }
        ],
        recommendations: [
          "Drink at least 2 liters of water daily",
          "Limit processed sugar intake",
          "Include 30 minutes of physical activity daily"
        ]
      };
      
      setGeneratedPlan(mockPlan);
      setStep(3);
    } catch (error) {
      console.error("Error generating diet plan:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderFormStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Basic Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="mr-2">🎂</span> Age
                </label>
                <input
                  type="number"
                  name="age"
                  value={userData.age}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-800 text-white placeholder-gray-400"
                  placeholder="Your age"
                  min="10"
                  max="100"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="mr-2">⚖️</span> Weight (kg)
                </label>
                <input
                  type="number"
                  name="weight"
                  value={userData.weight}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-800 text-white placeholder-gray-400"
                  placeholder="Your weight"
                  min="30"
                  max="200"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="mr-2">📏</span> Height (cm)
                </label>
                <input
                  type="number"
                  name="height"
                  value={userData.height}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-800 text-white placeholder-gray-400"
                  placeholder="Your height"
                  min="120"
                  max="250"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label className="flex items-center text-gray-700 dark:text-gray-300">
                  Gender
                </label>
                <select
                  name="gender"
                  value={userData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-800 text-white"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            
            <div className="flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-md transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Preferences & Goals</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">
                  Activity Level
                </label>
                <select
                  name="activityLevel"
                  value={userData.activityLevel}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-800 text-white"
                >
                  <option value="sedentary">Sedentary (little or no exercise)</option>
                  <option value="light">Lightly active (light exercise 1-3 days/week)</option>
                  <option value="moderate">Moderately active (moderate exercise 3-5 days/week)</option>
                  <option value="active">Active (hard exercise 6-7 days/week)</option>
                  <option value="very_active">Very active (very hard exercise & physical job)</option>
                </select>
              </div>
              
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">
                  Health Goals
                </label>
                <select
                  name="healthGoals"
                  value={userData.healthGoals}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-800 text-white"
                >
                  <option value="weight_loss">Weight Loss</option>
                  <option value="weight_gain">Weight Gain</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="muscle_gain">Muscle Gain</option>
                  <option value="improve_health">Improve Overall Health</option>
                </select>
              </div>
              
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">
                  Dietary Preferences
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="vegetarian"
                      checked={userData.dietaryPreferences.includes('vegetarian')}
                      onChange={handleCheckboxChange}
                      className="rounded text-emerald-500 focus:ring-emerald-500"
                    />
                    <span>Vegetarian</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="vegan"
                      checked={userData.dietaryPreferences.includes('vegan')}
                      onChange={handleCheckboxChange}
                      className="rounded text-emerald-500 focus:ring-emerald-500"
                    />
                    <span>Vegan</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="gluten_free"
                      checked={userData.dietaryPreferences.includes('gluten_free')}
                      onChange={handleCheckboxChange}
                      className="rounded text-emerald-500 focus:ring-emerald-500"
                    />
                    <span>Gluten-Free</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="dairy_free"
                      checked={userData.dietaryPreferences.includes('dairy_free')}
                      onChange={handleCheckboxChange}
                      className="rounded text-emerald-500 focus:ring-emerald-500"
                    />
                    <span>Dairy-Free</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="low_carb"
                      checked={userData.dietaryPreferences.includes('low_carb')}
                      onChange={handleCheckboxChange}
                      className="rounded text-emerald-500 focus:ring-emerald-500"
                    />
                    <span>Low-Carb</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="keto"
                      checked={userData.dietaryPreferences.includes('keto')}
                      onChange={handleCheckboxChange}
                      className="rounded text-emerald-500 focus:ring-emerald-500"
                    />
                    <span>Keto</span>
                  </label>
                </div>
              </div>
              
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">
                  Allergies (comma separated)
                </label>
                <input
                  type="text"
                  name="allergies"
                  value={userData.allergies}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-800 text-white placeholder-gray-400"
                  placeholder="e.g. peanuts, shellfish"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">
                  Existing Medical Conditions
                </label>
                <input
                  type="text"
                  name="existingConditions"
                  value={userData.existingConditions}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-800 text-white placeholder-gray-400"
                  placeholder="e.g. diabetes, hypertension"
                />
              </div>
            </div>
            
            <div className="flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-md transition-colors flex items-center"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                  </>
                ) : (
                  <>
                    <span className="mr-2">📋</span>
                    Generate Diet Plan
                  </>
                )}
              </button>
            </div>
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Your Personalized Diet Plan</h2>
                <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 text-sm font-medium rounded-full">
                  {generatedPlan.goal.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-500 dark:text-gray-300 mb-2">Daily Calories</h3>
                  <p className="text-3xl font-bold text-emerald-500">{generatedPlan.calories}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">kcal/day</p>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-500 dark:text-gray-300 mb-2">Diet Type</h3>
                  <p className="text-xl font-medium text-gray-800 dark:text-white">
                    {userData.dietaryPreferences.length > 0 
                      ? userData.dietaryPreferences
                          .map(p => p.split('_')
                          .map(w => w.charAt(0).toUpperCase() + w.slice(1))
                          .join(' '))
                          .join(', ')
                      : 'Balanced'}
                  </p>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-500 dark:text-gray-300 mb-2">Activity Level</h3>
                  <p className="text-xl font-medium text-gray-800 dark:text-white">
                    {userData.activityLevel
                      .split('_')
                      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                      .join(' ')}
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Meal Plan</h3>
                
                {generatedPlan.meals.map((meal, index) => (
                  <div key={index} className="border-l-4 border-emerald-500 pl-4 py-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-gray-800 dark:text-white">{meal.time}</h4>
                        <p className="text-gray-600 dark:text-gray-300">{meal.description}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{meal.nutrients}</p>
                      </div>
                      <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 text-sm font-medium rounded-full">
                        {meal.calories} kcal
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              {generatedPlan.recommendations && (
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">Recommendations</h3>
                  <ul className="space-y-2">
                    {generatedPlan.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start">
                        <span className="flex-shrink-0 h-5 w-5 text-emerald-500 mt-0.5 mr-2">•</span>
                        <span className="text-gray-700 dark:text-gray-300">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            
            <div className="flex justify-between">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Edit Information
              </button>
              <button
                onClick={() => {
                  setStep(1);
                  setGeneratedPlan(null);
                }}
                className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-md transition-colors"
              >
                Create New Plan
              </button>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
          Personalized Diet Plan
        </h2>
        <p className="mt-3 text-xl text-gray-500 dark:text-gray-400">
          Get a customized meal plan based on your body metrics and goals
        </p>
      </div>
      
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sm:p-8">
        {step < 3 && (
          <div className="flex mb-6">
            <div className={`flex-1 border-b-2 ${step >= 1 ? 'border-emerald-500' : 'border-gray-200 dark:border-gray-700'} pb-2`}>
              <p className={`text-xs font-medium text-center ${step >= 1 ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500 dark:text-gray-400'}`}>STEP 1</p>
              <p className={`text-sm font-medium text-center ${step >= 1 ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>Basic Info</p>
            </div>
            <div className={`flex-1 border-b-2 ${step >= 2 ? 'border-emerald-500' : 'border-gray-200 dark:border-gray-700'} pb-2`}>
              <p className={`text-xs font-medium text-center ${step >= 2 ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500 dark:text-gray-400'}`}>STEP 2</p>
              <p className={`text-sm font-medium text-center ${step >= 2 ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>Preferences</p>
            </div>
            <div className={`flex-1 border-b-2 ${step >= 3 ? 'border-emerald-500' : 'border-gray-200 dark:border-gray-700'} pb-2`}>
              <p className={`text-xs font-medium text-center ${step >= 3 ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500 dark:text-gray-400'}`}>STEP 3</p>
              <p className={`text-sm font-medium text-center ${step >= 3 ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>Your Plan</p>
            </div>
          </div>
        )}
        
        {renderFormStep()}
      </div>
    </section>
  );
};

export default Diet;