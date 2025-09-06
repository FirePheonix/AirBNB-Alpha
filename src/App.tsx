import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import PropertyDetail from './pages/PropertyDetail';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/property/:id" element={<PropertyDetail />} />
            {/* Placeholder routes */}
            <Route path="/profile" element={<div className="p-8 text-center">Profile page - Coming soon!</div>} />
            <Route path="/trips" element={<div className="p-8 text-center">Trips page - Coming soon!</div>} />
            <Route path="/wishlist" element={<div className="p-8 text-center">Wishlist page - Coming soon!</div>} />
            <Route path="/host" element={<div className="p-8 text-center">Host page - Coming soon!</div>} />
            <Route path="/help" element={<div className="p-8 text-center">Help page - Coming soon!</div>} />
            {/* Catch all route */}
            <Route path="*" element={
              <div className="p-8 text-center">
                <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
                <p className="text-gray-600">The page you're looking for doesn't exist.</p>
              </div>
            } />
          </Routes>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
