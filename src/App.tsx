import { Routes, Route } from 'react-router-dom';
import ListingPage from './pages/ListingPage';
import DetailPage from './pages/DetailPage';
import Header from './components/Header';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<ListingPage />} />
          <Route path="/vehicle/:id" element={<DetailPage />} />
        </Routes>
      </main>
      <footer className="bg-white border-t border-gray-200 py-8 mt-12">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© 2026 TruckSales Simplified. Built for demonstration purposes.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
