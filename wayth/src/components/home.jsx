import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { Sun, Moon } from 'lucide-react';
import SlidingPhoneMockup from './phone';

function Home() {
  const [darkMode, setDarkMode] = useState(true);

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
          <button className="mt-4 px-10 py-3 rounded-full text-lg font-semibold bg-gradient-to-r from-lime-400 to-sky-500 hover:from-pink-500 hover:to-yellow-500 transition-all duration-300 shadow-lg hover:scale-105">
            🚀 Get Started
          </button>
        </motion.div>
      </div>

      {/* Phone Mockup with Parallel Content */}
      <div className="relative flex flex-col md:flex-row items-center justify-center px-8 md:px-20 gap-16 mt-24 mb-40">
        {/* Animated Background Elements */}
        <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 blur-3xl opacity-25 animate-ping z-0" />
        <div className="absolute w-[250px] h-[250px] rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-500 blur-2xl opacity-20 animate-pulse z-0" />
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:20px_20px] opacity-20" />
        
        {/* Phone Mockup */}
        <div className="relative z-10 w-full md:w-auto">
          <SlidingPhoneMockup />
        </div>

        {/* Parallel Content */}
        <motion.div 
          className="relative z-10 max-w-xl space-y-6"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-400">
            Real-time Progress Tracking
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <span className="text-emerald-400 text-xl">📊</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Detailed Analytics</h3>
                <p className="text-white/80">Track your Calories and start eating healthy by getting  analysis of what you eat</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                <span className="text-blue-400 text-xl">🏃‍♀️</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Personalized Recommendations </h3>
                <p className="text-white/80">Get AI generated Diet plans and Workout Plans that suits your body type </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                <span className="text-purple-400 text-xl">🤖</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">AI Coach</h3>
                <p className="text-white/80">Get AI support to clear all your Doubts and Achieve your goals smoothly</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400">
                <CountUp end={98} duration={3} suffix="%"/> 
              </div>
              <div className="text-sm text-white/70">User Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">
                <CountUp end={42} duration={3} suffix="K"/> 
              </div>
              <div className="text-sm text-white/70">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">
                <CountUp end={3.7} duration={3} decimals={1}/> 
              </div>
              <div className="text-sm text-white/70">Avg Rating</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Features Section */}
      <section className="px-6 md:px-20 mb-32">
        <h2 className="text-4xl font-bold text-center text-emerald-400 mb-14">Your Smart Fitness Assistant</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              title: 'Intelligent Workouts',
              desc: 'Adaptive routines generated by AI to match your pace and progress.',
            },
            {
              title: 'Nutrition Guidance',
              desc: 'Tailored meal plans and food tracking to keep you energized and on track.',
            },
            {
              title: 'Motivation That Lasts',
              desc: 'Track progress, earn rewards, and stay motivated through gamified fitness. 🚀',
            },
          ].map(({ title, desc }, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white/10 dark:bg-white/5 backdrop-blur-xl rounded-3xl shadow-xl p-6 border border-white/10"
            >
              <h3 className="text-xl font-bold text-emerald-300 mb-2">{title}</h3>
              <p className="text-white/90 dark:text-gray-300">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cyan-700 py-6 text-center text-white font-medium text-lg">
        Made with ❤️ by Prankit Bajpai
      </footer>
    </div>
  );
}

export default Home;