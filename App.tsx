import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import WeatherApp from "./WeatherApp";
import StudentList from "./StudentList";
import StudentDetail from "./StudentDetail";
import NewsApp from "./NewsApp";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  return (
    <>
  
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        html, body, #root {
          height: 100%;
          margin: 0;
          padding: 0;
        }
      `}</style>

      <div
        style={{
          fontFamily: "Arial, Helvetica, sans-serif",
          maxWidth: 1000,
          margin: "0 auto",
          padding: "16px",
        }}
      >
      
        <header
          style={{
            background: "#f9f9f9",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          
        </header>

        <nav
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            marginTop: "10px",
          }}
        >
          <Link
            to="/"
            style={{
              padding: "8px 14px",
              background: "#1976d2",
              color: "white",
              borderRadius: 6,
              textDecoration: "none",
            }}
          >
            Thời tiết
          </Link>
          <Link
            to="/students"
            style={{
              padding: "8px 14px",
              background: "#1976d2",
              color: "white",
              borderRadius: 6,
              textDecoration: "none",
            }}
          >
            Danh sách sinh viên
          </Link>
          <Link
            to="/news"
            style={{
              padding: "8px 14px",
              background: "#1976d2",
              color: "white",
              borderRadius: 6,
              textDecoration: "none",
            }}
          >
            Tin tức
          </Link>
        </nav>

        <main style={{ marginTop: "20px" }}>
          <Routes>
            <Route path="/" element={<WeatherApp />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/students/:id" element={<StudentDetail />} />
            <Route path="/news" element={<NewsApp />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppShell />
    </Router>
  );
}
