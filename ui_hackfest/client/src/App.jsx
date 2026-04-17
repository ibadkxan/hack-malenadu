import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Seller from './pages/Seller';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0A0A0A] text-white">
        <Routes>
          <Route path="/" element={<Seller />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
