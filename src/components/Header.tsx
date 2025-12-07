import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Calculator, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Accueil", href: "/" },
    { label: "Simuler mes aides", href: "/simuler-aides", icon: <Calculator className="h-4 w-4" /> },
    { label: "Nos services", href: "/decouvrir-services", icon: <MessageSquare className="h-4 w-4" /> },
    { label: "Audit Énergétique", href: "#services" },
    { label: "Rénovation Globale", href: "#services" },
    { label: "Nos Réalisations", href: "#projects" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-[#1a1a1a]/90 backdrop-blur-md border-b border-white/5 py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">FEC</span>
              </div>
              <div className="hidden md:block">
                <span className="text-white font-bold text-xl">
                  France Energy Conseils
                </span>
                <p className="text-xs text-gray-400">Expert RGE Qualifié</p>
              </div>
            </Link>

            {/* Menu Desktop */}
            <nav className="hidden md:flex items-center space-x-8">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-gray-300 hover:text-white transition-colors font-medium text-sm flex items-center gap-2"
                  onClick={() => window.innerWidth < 768 && setIsMobileMenuOpen(false)}
                >
                  {item.icon}
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* CTA Desktop */}
            <Button 
              className="hidden md:flex border-2 border-green-500 bg-transparent text-green-500 hover:bg-green-500 hover:text-white transition-all"
              size="lg"
              onClick={() => {
                window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
              }}
            >
              Demander mon Audit
            </Button>

            {/* Menu Mobile */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 z-40 bg-[#1a1a1a]">
          <div className="container mx-auto px-4 py-8">
            <nav className="flex flex-col space-y-6">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-gray-300 hover:text-white text-lg font-medium py-2 flex items-center gap-3"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.icon}
                  {item.label}
                </Link>
              ))}
              <Button 
                className="w-full border-2 border-green-500 bg-transparent text-green-500 hover:bg-green-500 hover:text-white mt-4"
                size="lg"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                }}
              >
                Demander mon Audit
              </Button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;