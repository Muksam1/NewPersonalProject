import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Homepage from './pages/Homepage';
import BoysMoments from './pages/BoysMoments';
import TripPlans from './pages/TripPlans';
import PokharaDetails from './pages/PokharaDetails';
import SeePokharaDetails from './pages/SeePokharaDetails';
import GufaPokhariDetails from './pages/GufaPokhariDetails';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/boys-moments" element={<BoysMoments />} />
        <Route path="/trip-plans" element={<TripPlans />} />
        <Route path='/pokhara-details' element={<PokharaDetails/>} />
        <Route path='/details' element={<SeePokharaDetails/>} />
        <Route path='/gufa-pokhari-details' element={<GufaPokhariDetails/>} />
      </Routes>
    </BrowserRouter>
  );
}