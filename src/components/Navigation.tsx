import { Link, useLocation } from "react-router-dom";
import { Building2, Phone, Mail } from "lucide-react";

const Navigation = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm border-b border-border" 
         style={{ backgroundColor: 'rgba(10, 10, 15, 0.7)' }}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <Building2 className="w-8 h-8 text-primary transition-transform group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_hsl(var(--primary))]" />
          <span className="text-xl font-bold gradient-text">CollWdie Marketing</span>
        </Link>
        
        <div className="flex items-center space-x-8">
          <Link
            to="/"
            className={`font-medium nav-link-hover ${
              isActive("/") ? "text-primary text-glow" : "text-card-foreground"
            }`}
          >
            მთავარი
          </Link>
          <Link
            to="/contact"
            className={`font-medium nav-link-hover ${
              isActive("/contact") ? "text-primary text-glow" : "text-card-foreground"
            }`}
          >
            სერვისები
          </Link>
          <Link
            to="/contact"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-[var(--glow-yellow)] inline-flex items-center space-x-2"
          >
            <Phone className="w-4 h-4" />
            <span>კონტაქტი</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;