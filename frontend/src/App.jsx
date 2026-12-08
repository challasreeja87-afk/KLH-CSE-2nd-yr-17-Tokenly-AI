
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
  Link,
} from "react-router-dom";

import Home from "./pages/Home";
import Learn from "./pages/Learn";
import TokenizationLab from "./pages/TokenizationLab";
import Translate from "./pages/Translate";
import About from "./pages/About";

import "./App.css";

function App() {
  const navigation = [
    { name: "Home", path: "/" },
    { name: "Learn", path: "/learn" },
    { name: "Tokenization Lab", path: "/tokenization" },
    { name: "Translate", path: "/translate" },
    { name: "About", path: "/about" },
  ];

  return (
    <BrowserRouter>
      <div className="app">
        <nav className="navbar">
          <Link to="/" className="logo">
            <span className="logo-symbol">✳</span>
            TokenWise <span>AI</span>
          </Link>

          <div className="nav-links">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  isActive ? "active" : ""
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/tokenization" element={<TokenizationLab />} />
            <Route path="/translate" element={<Translate />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2026 TokenWise AI. Understand. Compare. Optimize.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
