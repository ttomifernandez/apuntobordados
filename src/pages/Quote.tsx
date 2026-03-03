import { motion } from "motion/react";
import { CloudUpload, FileText, Lock, Timer, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Quote() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-[1024px] mx-auto px-4 md:px-8 py-12 flex flex-col gap-8"
    >
      <div className="text-center space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-xs font-display uppercase tracking-widest text-slate-300">Servicio Priority</span>
        </div>
        <h1 className="text-white text-3xl md:text-5xl font-display font-black tracking-tight uppercase">
          COTIZACIÓN <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-500">VIP</span>
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto text-lg font-light">
          Diseña tu identidad corporativa en minutos. Completa los pasos para recibir una propuesta exclusiva.
        </p>
      </div>

      <div className="glass-card rounded-2xl p-0 overflow-hidden shadow-2xl">
        <div className="w-full h-1.5 bg-white/5">
          <div className="h-full bg-gradient-to-r from-primary to-rose-600 w-2/3 shadow-[0_0_10px_rgba(239,51,64,0.5)]"></div>
        </div>
        
        <div className="p-6 md:p-10 lg:p-12">
          {/* Stepper */}
          <div className="flex items-center justify-between mb-12 relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -z-10"></div>
            <div className="flex flex-col items-center gap-2 bg-background-dark/80 backdrop-blur px-2">
              <div className="w-10 h-10 rounded-full bg-primary border-2 border-primary flex items-center justify-center font-bold font-display text-white shadow-[0_0_15px_rgba(239,51,64,0.4)]">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Servicio</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-background-dark/80 backdrop-blur px-2">
              <div className="w-10 h-10 rounded-full border-2 border-primary text-primary flex items-center justify-center font-bold font-display bg-background-dark shadow-[0_0_15px_rgba(239,51,64,0.2)]">
                2
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-white">Arte</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-background-dark/80 backdrop-blur px-2">
              <div className="w-10 h-10 rounded-full border-2 border-white/20 text-slate-500 flex items-center justify-center font-bold font-display bg-surface-dark">
                3
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Detalles</span>
            </div>
          </div>

          <form className="space-y-12">
            <div>
              <h3 className="text-xl font-display font-bold text-white mb-6 flex items-center gap-2 uppercase">
                <span className="text-primary">02.</span> Sube tu Logotipo o Arte
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <label className="group relative flex flex-col items-center justify-center w-full h-64 rounded-2xl border-2 border-dashed border-white/20 hover:border-primary/50 bg-white/5 hover:bg-white/10 transition-all cursor-pointer">
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
                    <div className="flex flex-col items-center justify-center pt-5 pb-6 relative z-10">
                      <div className="w-16 h-16 rounded-full bg-surface-dark mb-4 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <CloudUpload className="w-8 h-8 text-primary" />
                      </div>
                      <p className="mb-2 text-sm text-slate-300 text-center font-medium">
                        <span className="font-bold text-white hover:underline">Haz clic para subir</span> o arrastra y suelta aquí
                      </p>
                      <p className="text-xs text-slate-500">SVG, PNG, JPG, AI o PDF (Máx. 10MB)</p>
                    </div>
                    <input className="hidden" type="file" />
                  </label>
                  
                  <div className="mt-4 flex gap-3">
                    <div className="flex items-center gap-3 bg-white/5 p-2 pr-4 rounded-lg border border-white/10 w-fit">
                      <div className="w-10 h-10 rounded bg-white/10 flex items-center justify-center text-primary">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-white">logo-empresa-vector.ai</span>
                        <span className="text-[10px] text-slate-400">2.4 MB • Completado</span>
                      </div>
                      <button className="ml-2 text-slate-400 hover:text-red-500 transition-colors">
                        <ArrowRight className="w-4 h-4 rotate-45" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 rounded-2xl p-6 border border-white/10 flex flex-col gap-4">
                  <h4 className="text-white font-display font-bold text-sm uppercase tracking-wide">Recomendaciones</h4>
                  <ul className="space-y-3">
                    {[
                      "Archivos vectoriales (.ai, .eps, .svg) garantizan la mejor calidad.",
                      "Indica los códigos Pantone si requieres colores exactos.",
                      "Resolución mínima de 300dpi para imágenes rasterizadas.",
                    ].map((rec, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-4 border-t border-white/10">
                    <p className="text-xs text-slate-500">¿No tienes el archivo listo? <a className="text-primary hover:underline" href="#">Salta este paso</a> y envíalo después.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-8 border-t border-white/10">
              <button className="text-slate-400 hover:text-white font-display font-medium text-sm uppercase tracking-wider flex items-center gap-2 transition-colors" type="button">
                <ArrowLeft className="w-4 h-4" /> Atrás
              </button>
              <button className="bg-primary hover:bg-red-600 text-white h-12 px-8 rounded-lg font-display font-bold uppercase tracking-wider glow-button flex items-center gap-2" type="button">
                <span>Siguiente Paso</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="flex justify-center gap-8 text-slate-500 text-sm mt-4">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4" />
          <span>Datos encriptados 256-bit</span>
        </div>
        <div className="flex items-center gap-2">
          <Timer className="w-4 h-4" />
          <span>Respuesta en &lt; 24h</span>
        </div>
      </div>
    </motion.div>
  );
}
