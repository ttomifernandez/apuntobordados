import { Scissors, Instagram, Facebook, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0d0f12] py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3 text-white opacity-90">
          <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-primary">
            <Scissors className="w-4 h-4" />
          </div>
          <span className="font-display font-bold tracking-widest text-sm uppercase">
            APUNTO BORDADOS
          </span>
        </div>

        <div className="text-slate-500 text-sm font-medium">
          © {new Date().getFullYear()} Apunto Bordados. Todos los derechos reservados.
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-slate-500 hover:text-primary transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="text-slate-500 hover:text-primary transition-colors">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="#" className="text-slate-500 hover:text-primary transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
