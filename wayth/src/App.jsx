import { Routes, Route } from 'react-router-dom';
import Navi from './components/navi';
import Home from './components/home';
import Diet from './components/diet';
import Workout from './components/workout';
import Assistant from './components/assistant';
import Calorie from './components/calorie';

function App() {
  return (
    <>
      <Navi />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/diet" element={<Diet />} />
        <Route path="/workout" element={<Workout />} />
        <Route path="/Assistant" element={<Assistant />} />
        <Route path="/calorie" element={<Calorie />} />
      </Routes>
    </>
  );
}

export default App;
