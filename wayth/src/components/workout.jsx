import React, { useState } from 'react';

const WorkoutPlan = () => {
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState({
    age: '',
    gender: 'male',
    weight: '',
    height: '',
    fitnessLevel: 'beginner',
    workoutDays: 3,
    goals: 'strength',
    equipment: ['dumbbells'],
    injuries: '',
    workoutDuration: 45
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
        equipment: [...prev.equipment, name]
      }));
    } else {
      setUserData(prev => ({
        ...prev,
        equipment: prev.equipment.filter(item => item !== name)
      }));
    }
  };

  const calculateWorkoutPlan = () => {
    // This is where you would normally call your ML model
    // For demo purposes, we'll simulate ML predictions with mock data
    
    // Simulate different workout plans based on user inputs
    let workoutType = '';
    let intensity = '';
    let focusAreas = [];
    
    // Determine workout type based on goals
    if (userData.goals === 'strength') {
      workoutType = 'Strength Training';
      focusAreas = ['Compound Lifts', 'Progressive Overload'];
    } else if (userData.goals === 'hypertrophy') {
      workoutType = 'Bodybuilding';
      focusAreas = ['Muscle Isolation', 'Volume Training'];
    } else if (userData.goals === 'endurance') {
      workoutType = 'Cardio & Endurance';
      focusAreas = ['Circuit Training', 'HIIT'];
    } else {
      workoutType = 'Functional Fitness';
      focusAreas = ['Full Body Movements', 'Mobility'];
    }
    
    // Determine intensity based on fitness level
    if (userData.fitnessLevel === 'beginner') {
      intensity = 'Low to Moderate';
    } else if (userData.fitnessLevel === 'intermediate') {
      intensity = 'Moderate';
    } else {
      intensity = 'High';
    }
    
    // Generate workout days
    const days = [];
    const exercisesPool = {
      strength: ['Squats', 'Deadlifts', 'Bench Press', 'Overhead Press', 'Rows'],
      hypertrophy: ['Bicep Curls', 'Tricep Extensions', 'Lateral Raises', 'Leg Press', 'Chest Fly'],
      endurance: ['Running', 'Cycling', 'Jump Rope', 'Burpees', 'Mountain Climbers'],
      general: ['Push-ups', 'Pull-ups', 'Lunges', 'Plank', 'Jump Squats']
    };
    
    let selectedExercises = [];
    if (userData.goals === 'strength') {
      selectedExercises = exercisesPool.strength;
    } else if (userData.goals === 'hypertrophy') {
      selectedExercises = exercisesPool.hypertrophy;
    } else if (userData.goals === 'endurance') {
      selectedExercises = exercisesPool.endurance;
    } else {
      selectedExercises = exercisesPool.general;
    }
    
    for (let i = 0; i < userData.workoutDays; i++) {
      const dayExercises = [];
      const exercisesPerDay = Math.min(5, Math.ceil(selectedExercises.length / userData.workoutDays));
      
      for (let j = 0; j < exercisesPerDay; j++) {
        const exerciseIndex = (i * exercisesPerDay + j) % selectedExercises.length;
        dayExercises.push({
          name: selectedExercises[exerciseIndex],
          sets: userData.fitnessLevel === 'beginner' ? 3 : 4,
          reps: userData.goals === 'strength' ? '4-6' : userData.goals === 'hypertrophy' ? '8-12' : '15-20',
          rest: userData.goals === 'strength' ? '2-3 min' : '30-60 sec'
        });
      }
      
      days.push({
        day: `Day ${i + 1}`,
        focus: i % 2 === 0 ? 'Upper Body' : 'Lower Body',
        exercises: dayExercises
      });
    }
    
    return {
      workoutType,
      intensity,
      focusAreas,
      duration: `${userData.workoutDuration} minutes per session`,
      days,
      recommendations: [
        `Warm up for 5-10 minutes before each session`,
        `Increase weights by 5% each week for progressive overload`,
        `Stay hydrated and maintain proper form`,
        `Get at least 7-8 hours of sleep for recovery`
      ]
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Simulate API call to ML model
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const plan = calculateWorkoutPlan();
      setGeneratedPlan(plan);
      setStep(3);
    } catch (error) {
      console.error("Error generating workout plan:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderFormStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Personal Details</h3>
            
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
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 text-white placeholder-gray-400"
                  placeholder="Your age"
                  min="13"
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
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 text-white placeholder-gray-400"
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
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 text-white placeholder-gray-400"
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
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 text-white"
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
                className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Fitness Preferences</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">
                  Fitness Level
                </label>
                <select
                  name="fitnessLevel"
                  value={userData.fitnessLevel}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 text-white"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">
                  Workout Goals
                </label>
                <select
                  name="goals"
                  value={userData.goals}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 text-white"
                >
                  <option value="strength">Strength</option>
                  <option value="hypertrophy">Muscle Growth (Hypertrophy)</option>
                  <option value="endurance">Endurance</option>
                  <option value="general">General Fitness</option>
                </select>
              </div>
              
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">
                  Days per Week
                </label>
                <input
                  type="range"
                  name="workoutDays"
                  min="2"
                  max="6"
                  value={userData.workoutDays}
                  onChange={handleChange}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>{userData.workoutDays} days</span>
                </div>
              </div>
              
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">
                  Workout Duration (minutes)
                </label>
                <input
                  type="range"
                  name="workoutDuration"
                  min="20"
                  max="120"
                  value={userData.workoutDuration}
                  onChange={handleChange}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>{userData.workoutDuration} mins</span>
                </div>
              </div>
              
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">
                  Available Equipment
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="dumbbells"
                      checked={userData.equipment.includes('dumbbells')}
                      onChange={handleCheckboxChange}
                      className="rounded text-blue-500 focus:ring-blue-500"
                    />
                    <span>Dumbbells</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="barbell"
                      checked={userData.equipment.includes('barbell')}
                      onChange={handleCheckboxChange}
                      className="rounded text-blue-500 focus:ring-blue-500"
                    />
                    <span>Barbell</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="resistance_bands"
                      checked={userData.equipment.includes('resistance_bands')}
                      onChange={handleCheckboxChange}
                      className="rounded text-blue-500 focus:ring-blue-500"
                    />
                    <span>Resistance Bands</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="kettlebells"
                      checked={userData.equipment.includes('kettlebells')}
                      onChange={handleCheckboxChange}
                      className="rounded text-blue-500 focus:ring-blue-500"
                    />
                    <span>Kettlebells</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="pullup_bar"
                      checked={userData.equipment.includes('pullup_bar')}
                      onChange={handleCheckboxChange}
                      className="rounded text-blue-500 focus:ring-blue-500"
                    />
                    <span>Pull-up Bar</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="none"
                      checked={userData.equipment.includes('none')}
                      onChange={handleCheckboxChange}
                      className="rounded text-blue-500 focus:ring-blue-500"
                    />
                    <span>Bodyweight Only</span>
                  </label>
                </div>
              </div>
              
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">
                  Injuries or Limitations
                </label>
                <input
                  type="text"
                  name="injuries"
                  value={userData.injuries}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 text-white placeholder-gray-400"
                  placeholder="e.g. bad knee, shoulder pain"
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
                className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md transition-colors flex items-center"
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
                    <span className="mr-2">💪</span>
                    Generate Workout Plan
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
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Your AI-Generated Workout Plan</h2>
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium rounded-full">
                  {generatedPlan.workoutType}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-500 dark:text-gray-300 mb-2">Intensity Level</h3>
                  <p className="text-xl font-bold text-blue-500">{generatedPlan.intensity}</p>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-500 dark:text-gray-300 mb-2">Workout Duration</h3>
                  <p className="text-xl font-medium text-gray-800 dark:text-white">
                    {generatedPlan.duration}
                  </p>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-500 dark:text-gray-300 mb-2">Focus Areas</h3>
                  <p className="text-md font-medium text-gray-800 dark:text-white">
                    {generatedPlan.focusAreas.join(', ')}
                  </p>
                </div>
              </div>
              
              <div className="space-y-8">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Weekly Schedule</h3>
                
                {generatedPlan.days.map((day, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-medium text-gray-800 dark:text-white">{day.day}: {day.focus}</h4>
                    </div>
                    
                    <div className="space-y-3">
                      {day.exercises.map((exercise, exIndex) => (
                        <div key={exIndex} className="bg-gray-50 dark:bg-gray-700 p-3 rounded-md">
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-800 dark:text-white">{exercise.name}</span>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              {exercise.sets} sets × {exercise.reps} reps
                            </span>
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Rest: {exercise.rest}
                          </div>
                        </div>
                      ))}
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
                        <span className="flex-shrink-0 h-5 w-5 text-blue-500 mt-0.5 mr-2">•</span>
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
                className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md transition-colors"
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
          AI Workout Plan Generator
        </h2>
        <p className="mt-3 text-xl text-gray-500 dark:text-gray-400">
          Get a personalized workout plan based on your fitness level and goals
        </p>
      </div>
      
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sm:p-8">
        {step < 3 && (
          <div className="flex mb-6">
            <div className={`flex-1 border-b-2 ${step >= 1 ? 'border-blue-500' : 'border-gray-200 dark:border-gray-700'} pb-2`}>
              <p className={`text-xs font-medium text-center ${step >= 1 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>STEP 1</p>
              <p className={`text-sm font-medium text-center ${step >= 1 ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>Personal Info</p>
            </div>
            <div className={`flex-1 border-b-2 ${step >= 2 ? 'border-blue-500' : 'border-gray-200 dark:border-gray-700'} pb-2`}>
              <p className={`text-xs font-medium text-center ${step >= 2 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>STEP 2</p>
              <p className={`text-sm font-medium text-center ${step >= 2 ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>Preferences</p>
            </div>
            <div className={`flex-1 border-b-2 ${step >= 3 ? 'border-blue-500' : 'border-gray-200 dark:border-gray-700'} pb-2`}>
              <p className={`text-xs font-medium text-center ${step >= 3 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>STEP 3</p>
              <p className={`text-sm font-medium text-center ${step >= 3 ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>Your Plan</p>
            </div>
          </div>
        )}
        
        {renderFormStep()}
      </div>
    </section>
  );
};

export default WorkoutPlan;