// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import FormikPage from './pages/FormikPage';
import StatePage from './pages/StatePage';

const App = () => (
  <Router>
    <div className="container mt-3">
      <nav className="mb-4">
        <Link className="btn btn-outline-primary me-2" to="/formik">Formik Form</Link>
        <Link className="btn btn-outline-secondary" to="/state">State Form</Link>
      </nav>
      <Routes>
        <Route path="/formik" element={<FormikPage />} />
        <Route path="/state" element={<StatePage />} />
        <Route path="*" element={<FormikPage />} />
      </Routes>
    </div>
  </Router>
);

export default App;
