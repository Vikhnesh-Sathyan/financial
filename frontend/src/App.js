import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthPage from "./pages/Register"; // your AuthPage file
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
