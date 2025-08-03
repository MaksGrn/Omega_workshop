import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Wrench } from "lucide-react";

const Header = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Strona główna" },
    { path: "/kalendarz", label: "Kalendarz" },
    { path: "/portfolio2", label: "Portfolio" },
  ];

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-primary rounded-lg shadow-glow">
              <Wrench className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                OMEGA WORKSHOP
              </h1>
              <p className="text-sm text-muted-foreground">
                Warsztat samochodów niezwykłych
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-foreground hover:text-accent transition-colors ${
                  location.pathname === item.path
                    ? "text-accent font-semibold"
                    : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Button variant="default" className="hidden md:inline-flex">
            Umów wizytę
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
