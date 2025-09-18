import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Masthead } from "./components/Masthead";
import { Features } from "./components/Features";
import { FeedbackForm } from "./components/FeedbackForm";
import { Footer } from "./components/Footer";
import { About } from "./components/About";
import { Dashboard } from "./components/Dashboard";
import { Contact } from "./components/contact";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "contact":
        return <Contact />;
      case "about":
        return <About />;
      case "dashboard":
        return <Dashboard />;
      case "home":
      default:
        return (
          <>
            <Masthead />
            <Features />
            <FeedbackForm />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderPage()}
      {currentPage !== "dashboard" && <Footer />}
    </div>
  );
}