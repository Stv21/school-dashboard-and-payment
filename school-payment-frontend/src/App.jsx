import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import TransactionsOverview from './pages/TransactionsOverview';
import SchoolTransactions from './pages/SchoolTransactions';
import StatusCheck from './pages/StatusCheck';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="transactions" element={<TransactionsOverview />} />
            <Route path="schools" element={<SchoolTransactions />} />
            <Route path="status" element={<StatusCheck />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;