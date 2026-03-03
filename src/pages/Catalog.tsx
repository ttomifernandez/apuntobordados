import { motion } from "motion/react";
import { Search, Filter, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useState } from "react";

const PRODUCTS = [
  { id: 1, category: "Ejecutivo Premium", title: "Blazer Oxford Slim", desc: "Corte italiano, lana fría de alta resistencia.", tag: "Best Seller", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4MpLFG_1kA94CG-EReKE3nHo_KHySOysxtyh3kpfyIRSayuwc6WUl2D0ii2LNxv2QQhV-s2Asng11JeXQNg0NdU0j3zVs0kFfZE99n8glywUOu4g2tNvl8dd5wrG0wznK_8mWXrYwGplFu-_oHlDzaymlIA4ZCiIb28yarwsBivK0DoO3upe2au6LfIrb-aO_koQ0yJ8PyhTSlQQiM76OKvakD723MT2p-SeTjU0-nwOZZgxXWc-OBW_2mEY47KkaHZgFbv1C4pcb", colors: ["#1e293b", "#1e3a8a"] },
  { id: 2, category: "Industrial High-Vis", title: "Overol Técnico Pro", desc: "Refuerzos de kevlar y cintas reflectivas 3M.", tag: "Industrial", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdTuiBa4YLpCmkAZ88_9Y64xDQdmT7s0QBB3QlmQ1dOYHjELA1GlP2iDujEzpJZJbuyCtsiPDus2KkR-jt0P9lJdUeWts_0KPJNeXbiJlLpt33S9BfyygbsCAfZp1aNqIjasiIJ7TzVAc8_8JTdVh0aHQsRHXXQZNPBaYdBP5R_reQE6qF8mX7X3pOVcZLv7ixIPo5G86TqSl3BMg6y3MMG0i6iKJvt-kVPCplN2pnmS7Uk6sRKFG4f31Vv5xIar4OzTUj_my9Hmdt", colors: ["#1e40af", "#ea580c"] },
  { id: 3, category: "Sanitario / Salud", title: "Scrub Antimicrobiano", desc: "Tecnología antifluido y tejido elástico 4-way.", tag: "Healthcare", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6pzEe3ZseVhb-lwgqFs6hoDZU2GcabcMHFxZjqlCCJCDiFDbtdvLctxl5TRMQtU2bf-HziTtZqt4slDe8wYNeUi8ACE4lrvViRLNdWakpk-ShkWpMfp6SxSus8hK1zUgCm93zCcK8bUJQDZqMqdae_jzBErjBHdpZepmj0WyQmAKgTlJtvW7f2fvhp4EJ4ltIf9GptCdIwePt2iXr3B5N8bxNb4b0E8Kwr-y9IwF3GQsjTKRakpSvCD6Dmrkdv83ce8dcjyWAqKs0", colors: ["#0f766e", "#93c5fd", "#ffffff"] },
  { id: 4, category: "Corporativo Casual", title: "Polo Piqué Premium", desc: "Algodón peruano con bordado de alta densidad.", tag: null, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5DzUO4TCrFxZ8xIwvveJ_ZUqt9KQ7qP_lKuMHB5F99oWdCBKiGzLQtR4vGL4tPL1Ik0gVWVEQxGn-pZdEZ5hJgD8VG-9tPolXDiFcAjIuxjo1b_jcYtSz9s7yYyFC6FoLsxZwbszwEmGIfZoOZfizuMv4DT5A-T-W8V53rPvta8Cxn8z1RYjUdymUXzj6gxCRe_jjKSAYdodwqSTKBbj-ZtReC_ppx8wFH9Yvne2TveZ9G4Y0gX9rs01PbyQrkl8NWdHRXrBA4oqQ", colors: ["#ffffff", "#000000", "#b91c1c"] },
  { id: 5, category: "Hostelería & Chef", title: "Filipina Chef Executive", desc: "Diseño cruzado con botones intercambiables.", tag: "Hostelería", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWVxaDFiYEmVpIWdYVfF6OAWZnMyg6ictELrYJWit1XYSk2Qb_P-yqXqxPVCE3_X4V8SGXG77SXWrEDDWWMlNPQcXRXOM6KhrALOGVGTEfCbTm19uH4avRI7Pd2OZu0nGEZ2e9pPCtsl4TbdhYvGd8FcSsdhMXD7ZnYMsjM2Pt6eMxcAuxWdkKFDBNOwcWlPYlVz706NytAkrPk259c3SU9BXtT1TKlmNQvx8QdGr2mWxVhUbhkgeX6a2Y7d5jvjcie2mhZsKVU9WS", colors: ["#ffffff", "#000000"] },
  { id: 6, category: "Ejecutivo Premium", title: "Camisa Ejecutiva Non-Iron", desc: "Algodón 100% tratado para resistencia a arrugas.", tag: null, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhwgdCqIQ0K4W9N_zPSBvGcs7pQv7chfMyhPWLXMc9D9aEQ0h6igVYcaKUTYKYIi_MZK3hz9mNjR-OE6SWOMFY_W8kKP6B1zvDMdE8UQ33ol9W26kRPAOXm7jDZA_69JZcVkmy1KK6fWmZmGEF9xadlK-ssz6ZplLibDubu94qkGe2f-0dwtsGZTPij5jhKwPNam506bjnEt4Iwyz2wCHU_QjZM8YStX9LL0tVAX8qWYC9wtvMiJpJkjZnCkzg-pB1AyjUvR869AAo", colors: ["#dbeafe", "#ffffff"] },
];

export default function Catalog() {
  const [selectedCategory, setSelectedCategory] = useState("Ejecutivo Premium");

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-[1400px] mx-auto px-4 md:px-8 py-12"
    >
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit mb-4">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            <span className="text-xs font-display uppercase tracking-widest text-slate-300">Colección 2024</span>
          </div>
          <h1 className="text-white text-4xl md:text-5xl font-display font-black tracking-tight mb-2 uppercase">
            CATÁLOGO <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">PREMIUM</span>
          </h1>
          <p className="text-slate-400 text-lg font-light max-w-2xl">
            Selección exclusiva de uniformes corporativos diseñados para proyectar autoridad y elegancia.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-400 text-sm uppercase tracking-wider font-display">Ordenar por:</span>
          <select className="bg-surface-dark border border-white/10 text-white text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5">
            <option>Relevancia</option>
            <option>Más recientes</option>
            <option>Precio: Menor a Mayor</option>
            <option>Precio: Mayor a Menor</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-3 space-y-8">
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-white font-display font-bold uppercase tracking-wider mb-4 border-b border-white/10 pb-2">Categorías</h3>
            <div className="space-y-3">
              {["Ejecutivo Premium", "Industrial High-Vis", "Sanitario / Salud", "Hostelería & Chef", "Corporativo Casual"].map((cat) => (
                <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={selectedCategory === cat}
                    onChange={() => setSelectedCategory(cat)}
                    className="form-checkbox text-primary rounded bg-white/5 border-white/20 focus:ring-0 focus:ring-offset-0" 
                  />
                  <span className="text-slate-300 group-hover:text-white transition-colors text-sm">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-white font-display font-bold uppercase tracking-wider mb-4 border-b border-white/10 pb-2">Material</h3>
            <div className="space-y-3">
              {["Algodón Pima", "Mezcla Poliéster", "Antifluido", "Ignífugo"].map((mat) => (
                <label key={mat} className="flex items-center space-x-3 cursor-pointer group">
                  <input type="checkbox" className="form-checkbox text-primary rounded bg-white/5 border-white/20 focus:ring-0 focus:ring-offset-0" />
                  <span className="text-slate-300 group-hover:text-white transition-colors text-sm">{mat}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-white font-display font-bold uppercase tracking-wider mb-4 border-b border-white/10 pb-2">Color Base</h3>
            <div className="grid grid-cols-5 gap-3">
              {["bg-white", "bg-black", "bg-blue-900", "bg-slate-500", "bg-red-700", "bg-green-900", "bg-indigo-900"].map((color, idx) => (
                <button key={idx} className={`w-8 h-8 rounded-full ${color} border-2 border-transparent hover:scale-110 transition-transform focus:border-primary`}></button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((product) => (
              <motion.div 
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-xl overflow-hidden group flex flex-col hover:border-white/20 transition-all duration-300"
              >
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={product.img} 
                    alt={product.title}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {product.tag && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">{product.tag}</span>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-white font-display font-bold">{product.category}</p>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg text-white font-display font-bold mb-1">{product.title}</h3>
                  <p className="text-slate-400 text-xs mb-4">{product.desc}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex gap-1">
                      {product.colors.map((c, i) => (
                        <div key={i} className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    <button className="text-primary hover:text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1 transition-colors group-hover:translate-x-1 duration-300">
                      Ver Detalles <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12 gap-2">
            <button className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-slate-400 hover:text-white hover:border-primary transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-lg bg-primary text-white font-bold flex items-center justify-center shadow-[0_0_15px_rgba(239,51,64,0.4)]">1</button>
            <button className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-slate-400 hover:text-white hover:border-primary transition-colors">2</button>
            <button className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-slate-400 hover:text-white hover:border-primary transition-colors">3</button>
            <span className="w-10 h-10 flex items-center justify-center text-slate-600">...</span>
            <button className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-slate-400 hover:text-white hover:border-primary transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
