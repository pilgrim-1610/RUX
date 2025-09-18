import { Button } from "./ui/button";

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const navbarBg = (currentPage === "about" || currentPage === "dashboard") ? "bg-black" : "bg-transparent backdrop-blur-sm";
  
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-black`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side navigation */}
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              <button 
                onClick={() => setCurrentPage("home")}
                className={`transition-colors ${
                  currentPage === "home" 
                    ? "text-white" 
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Home
              </button>
              <button 
                onClick={() => setCurrentPage("about")}
                className={`transition-colors ${
                  currentPage === "about" 
                    ? "text-white" 
                    : "text-gray-300 hover:text-white"
                }`}
              >
                About
              </button>
              <button 
                onClick={() => setCurrentPage("contact")}
                className={`transition-colors ${
                  currentPage === "contact" 
                    ? "text-white" 
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Contact
              </button>
            </div>
          </div>

          {/* Right side - Dashboard button */}
          <div className="flex items-center">
            <Button 
              onClick={() => setCurrentPage("dashboard")}
              variant="outline" 
              className={`bg-transparent border-white text-white hover:bg-white hover:text-black ${
                currentPage === "dashboard" ? "bg-white text-black" : ""
              }`}
            >
              Dashboard
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}