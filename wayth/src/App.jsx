import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Components
import Navi from './components/navi';
import Home from './components/home';
import Diet from './components/diet';
import Workout from './components/workout';
import Assistant from './components/assistant'; 
import Calorie from './components/calorie';
import Chatbot from './components/chatbot';

function App() {
  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-emerald-500/30">
      <Navi />
      
      <main className="pb-20"> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/diet" element={<Diet />} />
          <Route path="/workout" element={<Workout />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/calorie" element={<Calorie />} />
        
        </Routes>
      </main>

      {/* This renders the floating bubble on every page */}
      <Chatbot />
    </div>
  );
}

export default App;