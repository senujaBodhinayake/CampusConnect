import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Lost from './pages/Lost';
import Found from './pages/Found';
import AddItem from './pages/AddItem';
import Profile from './pages/Profile';
import Chat from './pages/Chat';
import Signup from './pages/Signup';

function App() {
  const token = localStorage.getItem('token');

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={token ? "/login" : "/login"} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/lost" element={token ? <Lost /> : <Navigate to="/login" />} />
        <Route path="/found" element={token ? <Found /> : <Navigate to="/login" />} />
        <Route path="/add-item" element={token ? <AddItem /> : <Navigate to="/login" />} />
        <Route path="/profile" element={token ? <Profile /> : <Navigate to="/login" />} />
        <Route path="/chat/:itemId" element={token ? <Chat /> : <Navigate to="/login" />} />
        <Route path="/chat" element={token ? <Chat /> : <Navigate to="/login" />} />
        <Route path="*" element={<h1 className="text-center mt-20 text-2xl">404 - Page Not Found</h1>} />
      </Routes>
    </Router>
  );
}

export default App;
