import { motion } from "motion/react";
import { ArrowRight, Play, CheckCircle2, Scissors, Settings, ShieldCheck, Cpu, Ruler, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="relative">
      {/* Background Blobs */}
      <div className="bg-blob top-[-300px] left-[-300px] w-[800px] h-[800px] opacity-10 animate-pulse" />
      <div className="bg-blob bottom-[20%] right-[-300px] w-[800px] h-[800px] opacity-10 animate-pulse delay-1000" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-8 relative z-10"
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit backdrop-blur-md">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span className="text-xs font-display uppercase tracking-[0.2em] text-slate-300 font-semibold">Excelencia Textil</span>
          </div>
          
          <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-display font-black leading-[1.05] tracking-tight drop-shadow-2xl">
            TRANSFORMAMOS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-500">TU IDENTIDAD</span>
            <br /> EN HILO
          </h1>
          
          <p className="text-slate-400 text-lg md:text-xl font-light leading-relaxed max-w-xl border-l-2 border-primary/50 pl-6">
            Bordado industrial de alta precisión y uniformes corporativos de lujo. Elevamos la imagen de tu marca con una calidad tangible en cada puntada.
          </p>
          
          <div className="flex flex-wrap gap-5 pt-2">
            <Link 
              to="/cotizar"
              className="bg-primary text-white h-14 px-8 rounded-lg font-display font-bold uppercase tracking-wider glow-button flex items-center gap-3 group"
            >
              <span>Solicitar Cotización</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/catalogo"
              className="h-14 px-8 rounded-lg font-display font-bold uppercase tracking-wider border border-white/20 hover:bg-white/5 hover:border-white/40 transition-all text-white backdrop-blur-sm flex items-center"
            >
              Ver Catálogo
            </Link>
          </div>
          
          <div className="flex gap-10 pt-8 border-t border-white/5 mt-2">
            <div className="group cursor-default">
              <p className="text-3xl font-display font-bold text-white group-hover:text-primary transition-colors">500+</p>
              <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Clientes Felices</p>
            </div>
            <div className="group cursor-default">
              <p className="text-3xl font-display font-bold text-white group-hover:text-primary transition-colors">100%</p>
              <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Calidad Garantizada</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative h-[550px] lg:h-[700px] rounded-3xl overflow-hidden group ring-1 ring-white/10 shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent z-10 opacity-80" />
          <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10 pointer-events-none" />
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvRE4CR4SeA2ggmAnBe7k7sq1bA7Eh2_2NyQxyBUDMX_mbabPaP1-ei7PXadFFBOfGFDdObtTdI9zoJc0Q-UCessbkkgkdGfkXoBXLwDuyqzRBE3jtyTUUzc6RSTdlUUsVkmxbwBKMDfsyLiTPtAYXHBJ_DE2f3WGLVairlkD9KvymcC-3a5q-1bvI2TsPbh0-ZWSCv6udfymA8Aok7Oika7IDEWwf-XjJxHH84HBhTq6LICBV7g0eWDnryHH8CUbKxV2JbAjlEzc0" 
            alt="Embroidery Detail"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 ease-out"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-10 left-8 right-8 z-20 glass-card p-5 rounded-2xl flex items-center gap-5 animate-float border-l-4 border-l-primary">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-red-900 flex items-center justify-center text-white shadow-lg shrink-0">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-display font-bold text-lg">Precisión Milimétrica</h4>
              <div className="flex items-center gap-2 mt-1">
                <span className="h-1 w-1 rounded-full bg-green-500" />
                <p className="text-slate-300 text-xs uppercase tracking-wider">Tecnología Japonesa</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Workflow Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-24 relative">
        <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Workflow</span>
          <h2 className="text-white text-3xl md:text-4xl font-display font-bold tracking-tight">PROCESO DE CREACIÓN</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {[
            { step: 1, title: "Diseño y Digitalización", desc: "Optimizamos tu logo y seleccionamos los hilos perfectos para asegurar la máxima fidelidad.", icon: Scissors },
            { step: 2, title: "Producción Industrial", desc: "Maquinaria de última generación ejecuta el bordado con precisión y velocidad inigualable.", icon: Settings },
            { step: 3, title: "Control de Calidad", desc: "Revisión manual de cada prenda, limpieza de hilos y empaquetado premium listo para entrega.", icon: ShieldCheck },
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass-card p-8 rounded-2xl border border-white/10 relative hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-background-dark border-4 border-primary flex items-center justify-center text-white font-bold font-display z-20 shadow-[0_0_20px_rgba(239,51,64,0.4)]">
                {item.step}
              </div>
              <div className="mt-4 text-center">
                <div className="w-16 h-16 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-6 text-primary">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-white text-xl font-display font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Visual Experience Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-24 flex flex-col gap-8">
        <div className="flex items-end justify-between border-b border-white/10 pb-4">
          <h2 className="text-white text-3xl font-display font-bold tracking-tight uppercase">EXPERIENCIA VISUAL</h2>
          <Link to="/proceso" className="hidden md:flex items-center gap-2 text-primary hover:text-white transition-colors text-sm font-bold uppercase tracking-wider group">
            Ver video completo <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="relative w-full aspect-video rounded-3xl overflow-hidden glass-card border border-white/10 group cursor-pointer shadow-2xl">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:opacity-50 transition-all duration-700 transform group-hover:scale-105" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCEkioQXReZm6W93BhvodorPPdRPj6FBNtBUyIPJtqUmlx1lGnxHEO6dKPetSy9s3NjZYjoBlt7wWL8SQnPWcrgmzAnHnbY6oQrjSOJSYIfRnRmO33aIvX2vA7Zl-fBb1X1wMQ53h35f0phB-3TKDDe-U4UuE4X5TYNsllznxIzBfO61vaXsEe_ZjiP33zRr8eBZf73OXvudfhjYSKSjDEJyP_MJo23CkMioonYbz6VzlAhygANtdPm6E9551fAur35yxh27ebXUI6U')" }}
          />
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="w-24 h-24 rounded-full bg-primary/90 text-white flex items-center justify-center pl-1 glow-button transform transition-all duration-300 group-hover:scale-110 group-hover:bg-primary shadow-[0_0_30px_rgba(239,51,64,0.6)]">
              <Play className="w-10 h-10 fill-current" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 p-8 md:p-12 z-20 w-full bg-gradient-to-t from-black/80 to-transparent">
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 rounded text-xs font-bold uppercase tracking-wider text-white mb-3 inline-block">Behind the Scenes</span>
            <h3 className="text-2xl md:text-4xl text-white font-display font-bold">Excelencia en Cada Puntada</h3>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-24 flex flex-col gap-12">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-white text-3xl md:text-4xl font-display font-bold tracking-tight mb-4 uppercase">SERVICIOS EXCLUSIVOS</h2>
          <p className="text-slate-400 text-lg">Soluciones integrales diseñadas para proyectar el profesionalismo de tu empresa.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { id: "01", title: "Bordado Industrial", desc: "Capacidad de producción masiva con tecnología de punta. Acabados perfectos, duraderos y colores vibrantes.", icon: Scissors },
            { id: "02", title: "Uniformes Corporativos", desc: "Confección de prendas de alta gama. Camisas, polos, chaquetas y accesorios diseñados para tu marca.", icon: CheckCircle2 },
            { id: "03", title: "Digitalización & Diseño", desc: "Transformamos tu logotipo en matrices de bordado optimizadas. Asesoría de imagen completa.", icon: Ruler },
          ].map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="glass-card p-8 rounded-2xl relative overflow-hidden group border-t-2 border-t-transparent hover:border-t-primary transition-all duration-500"
            >
              <div className="absolute -right-4 -bottom-10 text-9xl font-display font-black text-white/5 group-hover:text-primary/10 transition-colors select-none z-0">{service.id}</div>
              <div className="relative z-10 flex flex-col gap-6 h-full">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-rose-900 flex items-center justify-center text-white shadow-lg group-hover:shadow-[0_0_20px_rgba(239,51,64,0.4)] transition-shadow">
                  <service.icon className="w-8 h-8" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl text-white font-display font-bold mb-3">{service.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm">{service.desc}</p>
                </div>
                <Link to="/catalogo" className="text-white text-sm font-bold uppercase tracking-wider flex items-center gap-2 group-hover:text-primary transition-colors mt-auto">
                  Saber más <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-24">
        <div className="w-full bg-gradient-to-r from-primary/10 via-surface-dark to-transparent border border-white/10 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] pointer-events-none" />
          <div className="flex flex-col gap-4 relative z-10">
            <h3 className="text-white text-3xl md:text-4xl font-display font-bold">¿Listo para elevar tu marca?</h3>
            <p className="text-slate-400 text-lg max-w-md">Recibe una propuesta personalizada y visualización de tu logo en bordado en menos de 24 horas.</p>
          </div>
          <Link 
            to="/cotizar"
            className="bg-primary hover:bg-red-600 text-white h-14 px-10 rounded-xl font-display font-bold uppercase tracking-wider transition-all shrink-0 w-full md:w-auto shadow-[0_4px_20px_rgba(239,51,64,0.4)] hover:shadow-[0_4px_30px_rgba(239,51,64,0.6)] hover:-translate-y-1 relative z-10 flex items-center justify-center"
          >
            Contactar Ahora
          </Link>
        </div>
      </section>
    </div>
  );
}
