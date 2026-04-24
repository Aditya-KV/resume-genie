import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Landing from './components/Landing';
import Dashboard from './components/Dashboard'; 
import AnalysisDashboard from './components/AnalysisDashboard';
import AnalysisFeedback from './components/AnalysisFeedback';
import Sidebar from './components/Sidebar';
import Login from './components/Login';
import Register from './components/Register';
import ResumeBuilder from './components/ResumeBuilder';

// Add JWT to all axios requests
axios.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

const Layout = ({ children, onUploadNew }) => {
  return (
    <div className="flex min-h-screen bg-surface text-on-surface antialiased">
      <Sidebar onUploadNew={onUploadNew} />
      {children}
    </div>
  );
};

const AppContent = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(() => {
    try {
      const cached = JSON.parse(localStorage.getItem('lastResult'));
      // Discard stale cache from before originalText was added
      if (cached && !cached.originalText) {
        localStorage.removeItem('lastResult');
        return null;
      }
      return cached || null;
    } catch { return null; }
  });
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          await axios.get('http://localhost:5000/api/auth/me');
          setIsAuthenticated(true);
        } catch (err) {
          localStorage.removeItem('token');
          setIsAuthenticated(false);
        }
      }
      setIsAuthLoading(false);
    };
    checkAuth();
  }, []);

  const handleFileUpload = async (file) => {
    if (!file) return;

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('resume', file);

      const response = await axios.post('http://localhost:5000/api/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      const data = response.data.data;
      setResult(data);
      localStorage.setItem('lastResult', JSON.stringify(data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  const resetAnalysis = () => {
    setResult(null);
    localStorage.removeItem('lastResult');
    setError(null);
    navigate('/');
  };

  if (isAuthLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-surface"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary"></div></div>;
  }

  return (
    <Routes>
      <Route path="/login" element={!isAuthenticated ? <Login setAuth={setIsAuthenticated} /> : <Navigate to="/" />} />
      <Route path="/register" element={!isAuthenticated ? <Register setAuth={setIsAuthenticated} /> : <Navigate to="/" />} />
      
      <Route path="/" element={isAuthenticated ? <Landing onFileSelected={handleFileUpload} loading={loading} error={error} /> : <Navigate to="/login" />} />
      
      <Route path="/dashboard" element={
        isAuthenticated ? (
          <Layout onUploadNew={resetAnalysis}>
            <AnalysisDashboard result={result} />
          </Layout>
        ) : <Navigate to="/login" />
      } />

      <Route path="/analysis" element={
        isAuthenticated ? (
          <Layout onUploadNew={resetAnalysis}>
            <AnalysisFeedback result={result} />
          </Layout>
        ) : <Navigate to="/login" />
      } />

      <Route path="/job-match" element={
        isAuthenticated ? (
          <Layout onUploadNew={resetAnalysis}>
            <Dashboard result={result} onUploadNew={resetAnalysis} />
          </Layout>
        ) : <Navigate to="/login" />
      } />

      <Route path="/resume-builder" element={
        isAuthenticated ? (
          <Layout onUploadNew={resetAnalysis}>
            <ResumeBuilder result={result} />
          </Layout>
        ) : <Navigate to="/login" />
      } />

      <Route path="/settings" element={
        isAuthenticated ? (
          <Layout onUploadNew={resetAnalysis}>
            <div className="flex-1 p-8 bg-surface overflow-y-auto">
              <h2 className="text-3xl font-bold mb-8">Settings</h2>
              <button 
                onClick={() => {
                  localStorage.removeItem('token');
                  setIsAuthenticated(false);
                  navigate('/login');
                }}
                className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-bold hover:bg-red-100 transition-colors"
              >
                Log Out
              </button>
            </div>
          </Layout>
        ) : <Navigate to="/login" />
      } />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
