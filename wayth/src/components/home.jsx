import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { Sun, Moon } from 'lucide-react';
import SlidingPhoneMockup from './phone';
import { useNavigate } from 'react-router-dom'; // ✅ ADD THIS

function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const navigate = useNavigate(); // ✅ ADD THIS

  return (
    <div className={darkMode ? 'bg-gradient-to-br from-black via-gray-900 to-black text-white' : 'bg-white text-gray-800'}>
      
      {/* Toggle Button */}
      <div className="flex justify-end p-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full bg-gray-700 dark:bg-white hover:scale-110 transition"
        >
          {darkMode ? <Sun className="text-white" /> : <Moon className="text-black" />}
        </button>
      </div>

      {/* Hero Section */}
      <div className="min-h-screen flex flex-col md:flex-row items-center justify-center px-8 md:px-20 gap-12">
        <motion.img
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          src="https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600"
          alt="Fitness"
          className="rounded-full w-64 h-64 object-cover shadow-[0_0_40px_rgba(0,255,180,0.3)] hover:scale-105 transition duration-300"
        />

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-center md:text-left max-w-xl space-y-4"
        >
          <h1 className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-green-400 via-cyan-400 to-blue-500 text-transparent bg-clip-text">
            Transform Your Fitness Journey
          </h1>

          <p className="text-lg md:text-xl font-light text-white/90 dark:text-gray-300">
            The AI-powered fitness platform for smarter workouts, meal plans, and lifestyle balance. Designed just for you.
          </p>

          {/* ✅ FIXED BUTTON */}
          <button
            onClick={() => navigate('/diet')}
            className="mt-4 px-10 py-3 rounded-full text-lg font-semibold bg-gradient-to-r from-lime-400 to-sky-500 hover:from-pink-500 hover:to-yellow-500 transition-all duration-300 shadow-lg hover:scale-105"
          >
            🚀 Get Started
          </button>
        </motion.div>
      </div>

      {/* (Rest of your code SAME — no changes needed) */}

      <footer className="bg-cyan-700 py-6 text-center text-white font-medium text-lg">
        Made with ❤️ by Prankit Bajpai
      </footer>
    </div>
  );
}

export default Home;