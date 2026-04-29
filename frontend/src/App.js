import "./App.css";
import { Toaster } from "react-hot-toast";
import { BrowserRouter as Router, Routes } from "react-router-dom";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import useUserRoutes from "./components/routes/userRoutes";
import useAdminRoutes from "./components/routes/adminRoutes";
import { HelmetProvider } from "react-helmet-async";

function App() {
  const userRoutes = useUserRoutes();
  const adminRoutes = useAdminRoutes();

  return (
    <HelmetProvider>
      <Router>
        <div className="App">
          <Toaster position="top-center" />
          <Header />

          <div className="container">
            <Routes>
              {userRoutes}
              {adminRoutes}
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
