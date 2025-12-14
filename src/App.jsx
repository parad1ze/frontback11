import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Technologies from './pages/Technologies';
import TechnologyDetail from './pages/TechnologyDetail';
import AddTechnology from './pages/AddTechnology';
import Statistics from './pages/Statistics';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState('');

    useEffect(() => {
        const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const user = localStorage.getItem('username') || '';
        
        setIsLoggedIn(loggedIn);
        setUsername(user);
    }, []);

    const handleLogin = (user) => {
        setIsLoggedIn(true);
        setUsername(user);
    };

    const handleLogout = () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        setIsLoggedIn(false);
        setUsername('');
    };

    return (
        <Router>
            <div className="app">
                <Navigation 
                    isLoggedIn={isLoggedIn}
                    username={username}
                    onLogout={handleLogout}
                />
                
                <div className="app-content">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/technologies" element={<Technologies />} />
                        <Route path="/technology/:techId" element={<TechnologyDetail />} />
                        <Route path="/add-technology" element={<AddTechnology />} />
                        <Route path="/statistics" element={<Statistics />} />
                        <Route path="/settings" element={<Settings />} />
                        
                        <Route 
                            path="/login" 
                            element={
                                isLoggedIn ? (
                                    <Navigate to="/dashboard" replace />
                                ) : (
                                    <Login onLogin={handleLogin} />
                                )
                            } 
                        />
                        
                        <Route 
                            path="/dashboard" 
                            element={
                                <ProtectedRoute isLoggedIn={isLoggedIn}>
                                    <Dashboard />
                                </ProtectedRoute>
                            } 
                        />
                        
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </div>

                <footer className="app-footer">
                    <p>🚀 Трекер технологий v1.0 | React Router практика</p>
                    <div className="footer-links">
                        <a href="#privacy">Политика конфиденциальности</a>
                        <a href="#terms">Условия использования</a>
                        <a href="#contact">Контакты</a>
                    </div>
                </footer>
            </div>
        </Router>
    );
}

export default App;