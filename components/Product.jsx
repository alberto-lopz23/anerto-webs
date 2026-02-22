'use client';
import { motion } from "framer-motion";

const points = [
  "Clean and scalable architecture",
  "Pixel-perfect UI design",
  "Modern development stack",
  "SEO & performance optimization"
];

export default function Product() {
  return (
    <section id="product" className="py-32 overflow-hidden"> 
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">
            Designed for modern teams
          </h2>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            We combine performance, UX and modern design principles to deliver digital solutions that scale with your business.
          </p>

          <ul className="space-y-5">
            {points.map((p, i) => (
              <li key={p} className="flex items-center gap-4 text-gray-300">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center">
                  <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="font-medium">{p}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative group"
        >
          
          <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/30 to-purple-500/30 rounded-3xl blur-2xl opacity-50 group-hover:opacity-80 transition duration-1000" />
          
          <div className="relative bg-white/5 border border-white/10 rounded-3xl p-4 backdrop-blur-sm shadow-2xl">
            <div className="aspect-video bg-black/60 rounded-2xl flex flex-col items-center justify-center text-gray-500 border border-white/5 overflow-hidden">
               {/* Aquí iría la imagen o un mini dashboard real */}
               <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-transparent to-white/5">
                  <span className="text-sm font-mono tracking-widest uppercase">Dashboard Preview</span>
               </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}