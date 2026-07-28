import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BoysMoments from './pages/BoysMoments';
import Homepage from './pages/Homepage';
import TripPlans from './pages/TripPlans';
export default function App() {
  return (
    <BrowserRouter>
      <link rel="stylesheet" href="https://unicons.iconscout.com/release/v4.0.0/css/line.css" />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/BoysMoments" element={<BoysMoments />} />
        <Route path='/TripPlans' element={<TripPlans/>} />
      </Routes>
    </BrowserRouter>
  );
}