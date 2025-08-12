import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

// Layout

// Dashboard
import HomePage from './pages/home/home-page';

// Auth

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<HomePage />} path="/" />
      </Routes>
    </Router>
  );
}

export default App;
