import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FunnyMoments from './pages/FunnyMoments';
import Homepage from './pages/Homepage';

export default function App() {
  return (
    <BrowserRouter>
      <link rel="stylesheet" href="https://unicons.iconscout.com/release/v4.0.0/css/line.css" />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/funny-moments" element={<FunnyMoments />} />
      </Routes>
    </BrowserRouter>
  );
}