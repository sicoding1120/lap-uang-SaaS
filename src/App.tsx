import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/index.css';
import { Navbar, Hero, ProblemSolution, Features, CTA, Footer } from './components';
import { Login, Register } from './pages';

// Home Page Component
const HomePage = () => (
  <>
    <Navbar />
    <main style={{ width: '100%' }}>
      <Hero />
      <ProblemSolution />
      <Features />
      <CTA />
    </main>
    <Footer />
  </>
);

function App() {
  return (
    <Router>
      <div className="app" style={{ width: '100%' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
