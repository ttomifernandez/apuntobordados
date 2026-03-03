import { Link, useLocation } from "react-router-dom";
import { Menu, X, Scissors } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/src/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Servicios", href: "/" },
    { name: "Proceso", href: "/proceso" },
    { name: "Portafolio", href: "/catalogo" },
    { name: "Nosotros", href: "#" },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 border-b",
        scrolled
          ? "bg-background-dark/80 backdrop-blur-xl border-white/10 h-16"
          : "bg-transparent border-transparent h-20"
      )}
    >
      <div class="max-w-7xl mx-auto px-4 md:px-8 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
            <Scissors className="w-5 h-5" />
          </div>
          <h2 className="text-white text-xl font-display font-bold tracking-wide uppercase group-hover:tracking-wider transition-all duration-300">
            APUNTO BORDADOS
          </h2>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                "text-sm font-medium tracking-wide uppercase font-display transition-colors relative py-1",
                location.pathname === link.href
                  ? "text-primary"
                  : "text-slate-300 hover:text-white"
              )}
            >
              {link.name}
              {location.pathname === link.href && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-4">
          <Link
            to="/cotizar"
            className="bg-primary hover:bg-red-600 text-white text-sm font-bold font-display uppercase tracking-wider px-6 py-2.5 rounded-lg transition-all shadow-[0_0_15px_rgba(239,51,64,0.5)] hover:shadow-[0_0_25px_rgba(239,51,64,0.8)]"
          >
            Cotizar
          </Link>
        </div>

        <button
          className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background-dark border-b border-white/10 p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-slate-300 hover:text-white text-lg font-display uppercase tracking-wider"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/cotizar"
            className="bg-primary text-white text-center py-3 rounded-lg font-bold uppercase tracking-wider"
            onClick={() => setIsOpen(false)}
          >
            Cotizar
          </Link>
        </div>
      )}
    </header>
  );
}
