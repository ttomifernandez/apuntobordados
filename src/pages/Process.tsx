import { motion } from "motion/react";
import { Cpu, Palette, Settings, ShieldCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Process() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 flex flex-col gap-12 md:gap-24"
    >
      <section className="text-center max-w-4xl mx-auto flex flex-col gap-6 items-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-xs font-display uppercase tracking-widest text-slate-300">Estándar de Calidad</span>
        </div>
        <h1 className="text-white text-4xl md:text-6xl font-display font-black leading-tight tracking-tight uppercase">
          PROCESO DE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">EXCELENCIA INDUSTRIAL</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
          Cada puntada cuenta una historia de precisión. Descubre cómo transformamos materias primas de primera calidad en identidades corporativas que perduran.
        </p>
      </section>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-primary/30 to-transparent -translate-x-1/2 hidden lg:block" />

        {[
          {
            id: "01",
            title: "Digitalización y Matrizado",
            desc: "Todo comienza en el software. Nuestros expertos convierten tu logotipo en una matriz vectorial optimizada para bordado (ponchado). Ajustamos densidad, dirección de puntada y compensación de tejido.",
            tags: ["Wilcom Embroidery Studio", "Vectores .DST"],
            icon: Cpu,
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEkioQXReZm6W93BhvodorPPdRPj6FBNtBUyIPJtqUmlx1lGnxHEO6dKPetSy9s3NjZYjoBlt7wWL8SQnPWcrgmzAnHnbY6oQrjSOJSYIfRnRmO33aIvX2vA7Zl-fBb1X1wMQ53h35f0phB-3TKDDe-U4UuE4X5TYNsllznxIzBfO61vaXsEe_ZjiP33zRr8eBZf73OXvudfhjYSKSjDEJyP_MJo23CkMioonYbz6VzlAhygANtdPm6E9551fAur35yxh27ebXUI6U",
            label: "Optimización Digital"
          },
          {
            id: "02",
            title: "Selección de Insumos",
            desc: "La calidad del hilo define la longevidad del bordado. Utilizamos hilos de poliéster trilobal de alta tenacidad que resisten el desteñido y la rotura industrial.",
            tags: ["Madeira & Isacord", "Resistencia UV"],
            icon: Palette,
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCedRbCX_wKKSQGV4tiQkKyn1MULWB44aA45zYzSmoq74b8Smp5KlbLz4A3P1eXgiF1T3YMLDQpGgJC46YbfYCLAUannXxIiXbI5yUasV9mVqPnxosdzDruwGFCunRux_qB2ts-5oRqykYQdKOr5-sMMrYmIAQJdGd6TZqAEAiZ5uZHLWwOWkYmWXxxSGfuPZDyNi0KeDbeCv59D20EtqPdCUJjE3ILBFGZu4oy-6pjjAHv7MALNaMG5Q-30ZW2eoF2TIqb1fW9OZtr",
            label: "Hilos de Alta Tenacidad"
          },
          {
            id: "03",
            title: "Bordado Automatizado",
            desc: "Nuestras máquinas multicabezal operan a velocidades de hasta 1200 puntadas por minuto sin sacrificar precisión. Los bastidores magnéticos aseguran la tensión perfecta.",
            tags: ["Tajima Technology", "1200 PPM"],
            icon: Settings,
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvRE4CR4SeA2ggmAnBe7k7sq1bA7Eh2_2NyQxyBUDMX_mbabPaP1-ei7PXadFFBOfGFDdObtTdI9zoJc0Q-UCessbkkgkdGfkXoBXLwDuyqzRBE3jtyTUUzc6RSTdlUUsVkmxbwBKMDfsyLiTPtAYXHBJ_DE2f3WGLVairlkD9KvymcC-3a5q-1bvI2TsPbh0-ZWSCv6udfymA8Aok7Oika7IDEWwf-XjJxHH84HBhTq6LICBV7g0eWDnryHH8CUbKxV2JbAjlEzc0",
            label: "Maquinaria Industrial"
          },
          {
            id: "04",
            title: "Acabado y Control de Calidad",
            desc: "Cada prenda pasa por un proceso de limpieza manual para retirar hilos sobrantes y entretelas. Nuestro equipo de calidad inspecciona cada bordado individualmente.",
            tags: ["Vaporizado", "Empaque Premium"],
            icon: ShieldCheck,
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQILUaypqssDf7o1xRqXff76LBK4qauL6y9iOiTjAwxlg3zhmbjleq9MaXxKUEeoeF2cu9a9FM8zDjf6D09PwnVSoqGIzrhgIWrbqaqa0RIn9G-jAxn5uHLawbwYqjnisTOzVapvRkLPWwJpIl5RaRFM7phc2waRqAjnmyPay_qzN2m8wdYSItX3umdZ3uTxxocs2NosbiKkUbgzY3usCecARS2Trq77kMr1BR6Vd-7MKb4FJHQ0-t5RmuaEplCWXV3camvMNMwiFj",
            label: "Inspección Manual"
          }
        ].map((step, idx) => (
          <div key={idx} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-24 lg:mb-32 relative items-center">
            <div className={`order-2 ${idx % 2 === 0 ? "lg:order-1 lg:text-right" : "lg:order-2"} flex flex-col gap-6 relative z-10`}>
              <div className={`hidden lg:flex absolute ${idx % 2 === 0 ? "right-[-74px]" : "left-[-74px]"} top-0 w-12 h-12 bg-surface-dark border-4 border-primary rounded-full items-center justify-center z-20 shadow-xl shadow-primary/20`}>
                <span className="font-display font-bold text-white">{step.id}</span>
              </div>
              <div className="lg:hidden w-12 h-12 bg-surface-dark border-4 border-primary rounded-full flex items-center justify-center z-20 mb-4">
                <span className="font-display font-bold text-white">{step.id}</span>
              </div>
              <h3 className="text-3xl font-display font-bold text-white uppercase">{step.title}</h3>
              <p className="text-slate-400 text-lg leading-relaxed">{step.desc}</p>
              <div className={`flex flex-wrap gap-3 mt-2 ${idx % 2 === 0 ? "lg:justify-end" : ""}`}>
                {step.tags.map((tag, i) => (
                  <div key={i} className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-xs text-slate-300 uppercase tracking-wider font-bold">
                    {tag}
                  </div>
                ))}
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`order-1 ${idx % 2 === 0 ? "lg:order-2" : "lg:order-1"} relative group`}
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-purple-600/30 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
              <div className="glass-card p-2 rounded-2xl relative overflow-hidden h-[400px] lg:h-[500px] w-full">
                <img 
                  src={step.img} 
                  alt={step.title}
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-xl"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3">
                    <step.icon className="w-5 h-5 text-primary" />
                    <span className="text-white font-display font-bold uppercase tracking-wider text-sm">{step.label}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      <section className="mt-20 lg:mt-32 border-t border-white/10 pt-16 text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 uppercase">La calidad no es un accidente</h2>
        <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">Es el resultado de un esfuerzo inteligente. Permítenos llevar la imagen de tu empresa al siguiente nivel.</p>
        <Link 
          to="/cotizar"
          className="bg-primary hover:bg-red-600 text-white h-14 px-10 rounded-lg font-display font-bold uppercase tracking-wider glow-button inline-flex items-center gap-2"
        >
          <span>Iniciar Proyecto</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </motion.div>
  );
}
