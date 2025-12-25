import logo from './logo.svg';
import './App.css';
import {
  HashRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import Dashboard from './pages/Dashboard';
import ApprovalReview from './pages/ApprovalReview';

function App() {
  return (
    <Router>
      <Routes>
        <Route exact path="/" element={<Dashboard />} />
        <Route exact path="/review/:requestId" element={<ApprovalReview />} />
        {/* <Route exact path="/*" element={<div></div>} /> */}
      </Routes>
    </Router>
  );
}

export default App;
