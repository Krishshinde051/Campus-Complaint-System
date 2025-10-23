import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Logout from "./pages/logout";
import SubmitComplaint from "./pages/SubmitComplaint";
import PageNotFound from "./pages/PageNotFound";



function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />

      {/* Main content should expand to push footer down */}
      <div className="flex-grow">
        <Routes>
          {/* Redirect root to home */}
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Home />} />

          {/* Auth pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/logout" element={<Logout />} />

          {/* Other pages */}
          <Route path="/submit" element={<SubmitComplaint />} />

          {/* Catch-all route */}
          <Route path="*" element={<PageNotFound />} />

          

          

        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
